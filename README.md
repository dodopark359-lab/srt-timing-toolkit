# SRT Timing Toolkit

Check subtitle timing against a final video export with a local command-line tool, synthetic timing data, and a playback checklist.

```sh
node check-srt.mjs subtitles.srt
node check-srt.mjs subtitles.srt 15500
```

The optional second argument is the exported video's duration in milliseconds. The checker reports invalid timings, cue starts out of order, overlaps, and cues extending beyond the video. Status 0 means no findings, 1 means review the findings, and 2 indicates a usage or file error. It uses only Node.js built-in modules and reads the SRT locally. It cannot assess whether a caption matches speech or whether an overlap is intentional.

In [the example CSV](timing-examples.csv), each error is `cue_start_ms - spoken_onset_ms`. The source measurements are synthetic. Compare the fixed offset, gradual drift, and edit jump before choosing a repair. Use the [playback checklist](caption-qa.md) to confirm timing and caption layers against the final video.

The synthetic examples come from the guide “Why Is My Reel SRT Out of Sync After Import?”

Licensed under the MIT License.

This toolkit was created by [ReelToTxt](https://reeltotxt.com/).
