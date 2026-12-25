# Button feedback sounds

These three WAVs are extracted from the owner's game recording
(`Ori/c3c034ece7285eedce130594a6545d34.mp4`). The original quiet mono track was decoded
at 48 kHz; the recording contains three repeating waveforms separated by digital silence.
Instances of each class correlate at > .999 (normalized full-waveform correlation), so one
clean, non-overlapping instance of each class is used as the master.

| File | Observed role in the recording | Clean source window | Length |
| --- | --- | --- | --- |
| `reveal.wav` | sustained UI reveal / main interface shown | 3.0575–3.7852 s | 727.7 ms |
| `tap.wav` | crisp light toggle, dismiss, or small button | 8.2413–8.5685 s | 327.2 ms |
| `shift.wav` | shimmering modal / page or context transition | 7.2574–7.7326 s | 475.2 ms |

Masters: mono 16-bit PCM, 48 kHz, tiny DC removed, 1 ms edge fade, normalized to peak 0.9.
The playback gains in `app.js` keep the short and shimmer sounds at a similar RMS level
(roughly −27 to −29 dBFS) rather than making the transient-heavy `shift.wav` overpower them.
`manifest.json` records the measurements. `tools/extract_feedback_assets.py` rebuilds them.

Site mapping: `reveal` for opening the main menu/quick folder or returning Home; `shift`
for entering a primary destination, opening settings/music or positive confirmation; `tap`
for ordinary buttons, toggles, back/cancel/close and backdrop dismissal. The speaker disc
at the top of the home switches feedback off/on and remembers the preference locally.
