<img src="https://checopecko.github.io/Gamelink/logo.png" width="72" alt="GameLink logo">

# GameLink

GameLink helps you investigate slow downloads, unstable connections and moments of lag on Windows. Compare response times while your connection is idle and busy, then review the session timeline.

[Explore the interactive website](https://checopecko.github.io/Gamelink/)

**[Download GameLink 2.1.0 for Windows x64](https://github.com/ChecoPecko/Gamelink/releases/download/v2.1.0/GameLink-Setup.exe)** · 78.05 MB · [Latest release](https://github.com/ChecoPecko/Gamelink/releases/latest) · [All releases](https://github.com/ChecoPecko/Gamelink/releases)

The installer is unsigned. Keep Windows protections enabled. Check `Get-FileHash .\GameLink-Setup.exe -Algorithm SHA256` against the expected checksum for 2.1.0:

```text
509E9370320C3F1A4B055349315D98365408663D8316E59E577AF4C9628B465D
```

## Two ways to run the same checks

**Smart Mode** puts the test controls, adapter activity, response graphs and session history on one flight deck.

![GameLink Smart Mode dashboard](https://checopecko.github.io/Gamelink/smart.webp)

**Dumb Mode** uses a simple console over a miniature harbor. Start a test, read the ping needle and review devices recently seen by Windows.

![GameLink Dumb Mode console](https://checopecko.github.io/Gamelink/dumb.webp)

**Gaming Mode** can monitor a session when a game is detected, with your permission. Mark a lag event during play and compare it with the timeline afterward.

## Windows installation

Tested on Windows 11 x64. Windows 10 compatibility is unconfirmed. Setup uses .NET Framework 4.8. GameLink includes its runtime. The animated city requires an OpenGL 3.3 driver.

Use an official release and verify its SHA-256 against a trusted copy before running setup. Keep Windows security protections enabled. Exit GameLink from the tray before updating, follow the installer prompts and launch from Start.

## Questions and troubleshooting

**Does the website measure my connection?** No. Its animations use simulated data. Real tests run in the Windows application.

**Will optimization reduce ping?** Results depend on the cause. GameLink compares measurements before and after an approved change. It does not change router settings or promise faster service.

**Why is a device missing?** The list relies on the Windows neighbor cache. A device that has not communicated recently may be absent.

**Why is the city missing?** Check graphics driver support. On the website, try the visual quality menu or select Static for a still background.

**How do I report a bug?** [Open an issue](https://github.com/ChecoPecko/Gamelink/issues/new) with the GameLink version, Windows version, steps to reproduce, and expected and actual behavior. Remove personal information, network addresses and identifiers from screenshots or reports before sharing.

## Website credits

The interactive scenes use [Three.js](docs/Three-License.txt) and [Manrope](docs/Manrope-License.txt). Earth imagery comes from the [three-globe example maps](https://github.com/vasturiano/three-globe/tree/master/example/img) and [Three.js planet textures](https://threejs.org/examples/textures/planets/earth_clouds_1024.png).
