import { readFile } from 'node:fs/promises';

const timestamp = '(\\d{2,}):([0-5]\\d):([0-5]\\d),(\\d{3})';
const timingLine = new RegExp(`^${timestamp}\\s+-->\\s+${timestamp}(?:\\s+.*)?$`);

function milliseconds([hours, minutes, seconds, millis]) {
  return ((Number(hours) * 60 + Number(minutes)) * 60 + Number(seconds)) * 1000 + Number(millis);
}

function inspect(source, duration) {
  const findings = [];
  const normalized = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
  if (!normalized) return ['No cues found.'];

  const cues = [];
  let previousStart = -1;
  for (const [index, block] of normalized.split(/\n(?:[ \t]*\n)+/).entries()) {
    const [number, timing, ...caption] = block.split('\n');
    const label = `Block ${index + 1}`;
    const match = timingLine.exec(timing?.trim() ?? '');
    if (!/^\d+$/.test(number.trim()) || !match) {
      findings.push(`${label}: invalid cue number or timing line.`);
      continue;
    }
    const start = milliseconds(match.slice(1, 5));
    const end = milliseconds(match.slice(5, 9));
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || end <= start) {
      findings.push(`${label}: cue end must follow its start and both times must be representable.`);
      continue;
    }
    if (!caption.some(line => line.trim())) findings.push(`${label}: empty caption.`);
    if (start < previousStart) findings.push(`${label}: start time is out of order.`);
    if (end > duration) findings.push(`${label}: cue ends after the video duration.`);
    previousStart = start;
    cues.push({ label, start, end });
  }

  cues.sort((first, second) => first.start - second.start);
  let latestEndingCue;
  for (const cue of cues) {
    if (latestEndingCue && cue.start < latestEndingCue.end) {
      findings.push(`${cue.label}: overlaps ${latestEndingCue.label.toLowerCase()}.`);
    }
    if (!latestEndingCue || cue.end > latestEndingCue.end) latestEndingCue = cue;
  }
  return findings;
}

const [file, durationArg, ...extra] = process.argv.slice(2);
const duration = durationArg === undefined ? Infinity : Number(durationArg);
try {
  if (!file || extra.length || (durationArg !== undefined &&
      (!/^\d+$/.test(durationArg) || !Number.isSafeInteger(duration)))) {
    throw new Error('Usage: node check-srt.mjs FILE [VIDEO_DURATION_MS]');
  }
  const findings = inspect(await readFile(file, 'utf8'), duration);
  console.log(findings.length ? findings.join('\n') : 'No timing issues found.');
  process.exitCode = findings.length ? 1 : 0;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
