# Caption QA checklist

- [ ] Open the exact final video and its exported SRT together. Note the video's duration before checking the file.
- [ ] Mark clear spoken onsets near the beginning, middle, and end. For each, subtract the spoken onset from its cue start. Positive means the caption is late.
- [ ] Compare the errors. For a consistent offset, adjust both cue endpoints. For apparent drift, check the source and export time scales. For a sudden jump, check directly before and after the edit and review cues that cross it.
- [ ] Replay the opening, both sides of any repaired cut, and the last spoken words. Keep gaps that represent intended pauses.
- [ ] Review each line break in the final layout. Keep words that belong together on the same line when they fit.
- [ ] Check overlapping text with subtitle rendering disabled. Text remaining in the picture may be burned in. Inspect the file for an embedded subtitle stream and swap the sidecar SRT to isolate an external layer.
- [ ] Separate spoken words from on-screen labels or corrections when quoting the clip. Verify the quote against the audio at the matching cue.
