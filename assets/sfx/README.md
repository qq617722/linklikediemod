# Button feedback sounds

These three WAVs are extracted from the owner's game recording
(`Ori/c3c034ece7285eedce130594a6545d34.mp4`). The original quiet mono track was decoded
at 48 kHz; the recording contains three repeating waveforms separated by digital silence.
Instances of each class correlate at > .999 (normalized full-waveform correlation), so one
clean, non-overlapping instance of each class is used as the master.

| File (historical extraction ID) | Perceived character (owner-confirmed) | Clean source window | Length |
| --- | --- | --- | --- |
| `shift.wav` (served as **ding**) | clear “叮” used by all ordinary operations | 7.2574–7.7326 s | 475.2 ms |
| `tap.wav` (served as **rustle**) | the returning “哗啦” used by Back / Home return / Cancel / Close | 8.2413–8.5685 s | 327.2 ms |
| `reveal.wav` (served as **menu**) | the longer, brighter signature reserved for opening the main menu | 3.0575–3.7852 s | 727.7 ms |

Masters: mono 16-bit PCM, 48 kHz, tiny DC removed, 1 ms edge fade, normalized to peak 0.9.
`manifest.json` records the measurements. `tools/extract_feedback_assets.py` rebuilds them.
The playback gains in `app.js` were recalibrated against the actual bundled BGM levels:
the softest normalized recording is lifted least: ordinary ding stays near −40 dBFS RMS with
a restrained peak, while rustle and the main-menu signature sit near −36 dBFS RMS. They are
deliberately subtle so feedback stays well underneath music at normal volume. The gains are
the only place to tune perceived feedback level.

Site mapping (owner-confirmed, final): `shift.wav` → `ding` for every ordinary operation — buttons,
toggles, swatches, checkboxes, confirmations, opening pages/settings/dialogs and other forward
actions. `tap.wav` → `rustle` exclusively for return gestures: Back, Home when returning from
elsewhere, closing an open menu/sheet, Cancel/Close and backdrop dismissal. `reveal.wav` → `menu`
only for opening the bottom-center main menu. Internal keys in `app.js` are named by perceived
sound (`ding` / `rustle` / `menu`) so the historical filenames cannot be confused again.
The checkbox in the page appearance settings switches feedback off/on and remembers the
preference locally. The home keeps only its original gear and music discs.
