<p align="center">
  <img src="assets/varispeed-wordmark.webp" width="760" alt="varispeed.">
</p>

<h3 align="center">Find the difference in every cent.</h3>

<p align="center">Fine-tune pitch and speed, listen to two versions side by side, and export your tracks without opening a DAW.</p>

<p align="center">
  <a href="https://github.com/xaniess/varispeed/releases/latest"><strong>Download for Windows</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/xaniess/varispeed/releases">Release history</a>
  &nbsp; · &nbsp;
  <a href="https://github.com/xaniess/varispeed/issues">Report an issue</a>
</p>

<p align="center"><sub>Windows 10/11 · 64-bit · Local audio processing · No account · No subscription</sub></p>

<p align="center">
  <img src="assets/varispeed-studio.webp" width="960" alt="varispeed ivory-glass studio with muted silver and graphite-green waveforms, a track collection, and A/B listening controls">
</p>
<p align="center"><sub>Studio · v0.4.0 design preview · Simulated track data and browser material</sub></p>

## Listen with precision

| | |
| :--- | :--- |
| **Find your pitch** | Exact-cent resampling changes pitch, speed and duration together. Adjust tracks individually or apply a shift to the collection. |
| **Hear the difference** | Compare A and B with a short crossfade, shared waveform timing, synchronized relative seeking and an optional left/right headphone pan cue. |
| **Match a reference** | Compare an existing export and estimate its speed-coupled pitch shift from aligned timing, with clearly labeled confidence or duration-based fallback. |
| **Make it yours** | Name individual files or use a batch template. Export to FLAC, WAV, MP3 or M4A without touching the originals. |

Your audio stays on your device. The updater contacts only the public release feed.

## Get started

1. [Download the latest installer](https://github.com/xaniess/varispeed/releases/latest) and open the NSIS setup executable.
2. Add audio files, or drop them onto the collection. Choose a track and enter a pitch shift in cents.
3. Use A/B to compare the original and processed audio. For an existing export, choose Reference and attach the matching file.
4. Set the format and destination, then select **Export collection**.

Already installed an official release? Open **Updates** to check for signed updates.

> Windows SmartScreen may flag unfamiliar installers because Varispeed does not have a Windows Authenticode certificate. Only use this repository's official releases. Tauri updater signatures separately authenticate app updates.

## A few things to know

Varispeed couples pitch and speed, like changing the playback rate of a record. Reference mode estimates the shift between two versions of the same recording; it is not a key detector or an independent pitch measurement. If aligned audio timing is inconclusive, a labeled duration-based estimate can be affected by silence or encoding padding.

The v0.4.0 design preview retains varispeed’s original ivory and champagne palette, with the glass treatment and type system of [xmvolta](https://github.com/xaniess/xmvolta). Native Acrylic appearance depends on Windows and its transparency settings. Preview images show simulated data, not a native Windows capture. Check Releases for the latest published installer.

<details>
<summary>For developers</summary>

Install Node.js LTS, the Rust Windows MSVC toolchain, and Microsoft C++ Build Tools. Prepare the FFmpeg and FFprobe sidecars before running Tauri.

```powershell
npm ci
npm test
npm run build
./scripts/prepare-ffmpeg.ps1
npm run tauri dev
```

The Rust backend launches only the bundled FFmpeg sidecars; preview files are cached locally and cleared at startup.

[Design](DESIGN_GUIDELINES.md) · [Shared guidelines](lutera_product_guidelines.md) · [Changelog](CHANGELOG.md) · [Release workflow](RELEASES.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

Built with Tauri, Rust, Windows WebView2 and FFmpeg. Bundled fonts are distributed under their respective SIL Open Font Licenses.

</details>

<p align="center"><sub>lūtera</sub></p>
