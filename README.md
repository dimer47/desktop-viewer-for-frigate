<p align="center"><img src="docs/brand/logo.png" width="128" alt="Desktop Viewer for Frigate"></p>

# 🎥 Desktop Viewer for Frigate

![Version](https://img.shields.io/github/v/release/dimer47/desktop-viewer-for-frigate?color=red&style=flat-square) ![Last update](https://img.shields.io/github/last-commit/dimer47/desktop-viewer-for-frigate?color=yellow&label=last%20update&style=flat-square) ![Tests](https://img.shields.io/github/actions/workflow/status/dimer47/desktop-viewer-for-frigate/test.yml?label=tests&style=flat-square) ![License](https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square) ![Electron](https://img.shields.io/badge/Electron-44-47848F?style=flat-square&logo=electron&logoColor=white) ![Vue](https://img.shields.io/badge/Vue.js-3-4FC08D?style=flat-square&logo=vue.js&logoColor=white) ![Windows](https://img.shields.io/badge/Windows-x64-0078D6?style=flat-square&logo=windows&logoColor=white) ![macOS](https://img.shields.io/badge/macOS-Apple%20%26%20Intel-000000?style=flat-square&logo=apple&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-x64%20%26%20arm64-FCC624?style=flat-square&logo=linux&logoColor=black)

**English** · [Français](README.fr.md)

**Desktop monitoring station for Frigate NVR.** 📺
Live cameras, synchronized playback, events and multi-screen video walls, in a real Windows, macOS and Linux application.

![Camera grid](docs/screenshots/grille.png)

## 🎉 Features

- 📡 **Live WebRTC** (go2rtc), automatic fallback to 1 image/s
- 🧩 **Layouts**: drag-and-drop camera grids, enlarged camera, full screen
- 🕰️ **Timeline**: recordings, motion, alerts; synchronized playback of all cameras, adjustable speed, thumbnail on hover
- 🔔 **Events** in real time: search (plate, face, zone), seen / unseen, details with clip
- 🖥️ **Video walls**: one layout per screen, as video or images, with no screen limit
- ✂️ **MP4 clip export**: start → end range, several cameras at once, right-click on a timeline event
- 📸 **Snapshots** at original resolution
- 🔊 Camera **audio**, 🕹️ **PTZ** (ONVIF motorized cameras)
- 📊 Server and stream **statistics**: CPU, bitrate, frames per second
- 🔐 **Secure connection**: HTTPS, self-signed certificate pinned by fingerprint, password encrypted by the system
- 🔔 System **notifications**, notification area, launch at login
- 🔄 **Automatic updates** from GitHub releases
- 🌍 **10 languages**: French, English, Spanish, Portuguese, Russian, Chinese, Arabic, Hindi, Bengali, Indonesian

## 🖼️ Preview

| Grid and events | Clip export |
|---|---|
| ![Grid](docs/screenshots/grille.png) | ![Export](docs/screenshots/export.png) |

> 📸 Screenshots taken on the development mock server (`npm run mock`), with test images.

## 📍 Installation

Download the latest version: **[Releases](https://github.com/dimer47/desktop-viewer-for-frigate/releases/latest)**

| System | File |
|---|---|
| Windows 10 / 11 (x64) | `Desktop-Viewer-for-Frigate-Setup-x.y.z.exe` |
| macOS, Apple silicon | `Desktop-Viewer-for-Frigate-x.y.z-arm64.dmg` |
| macOS, Intel | `Desktop-Viewer-for-Frigate-x.y.z-x64.dmg` |
| Debian / Ubuntu | `Desktop-Viewer-for-Frigate-x.y.z-amd64.deb` or `-arm64.deb` |
| Other Linux | `Desktop-Viewer-for-Frigate-x.y.z-x86_64.AppImage` or `-arm64.AppImage` |

The application is not signed with a paid certificate:

- 🪟 **Windows**: SmartScreen "unknown publisher" warning → *More info* → *Run anyway*
- 🍎 **macOS**: first launch by right-clicking the app → *Open* → *Open*
- 🍎 If macOS says it is "damaged": `xattr -dr com.apple.quarantine "/Applications/Desktop Viewer for Frigate.app"`
- 🐧 **Linux**: `sudo apt install ./file.deb`, or make the AppImage executable (`chmod +x`) and run it

## 🔌 Connecting to Frigate

| Port | Mode |
|---|---|
| `8971` (recommended) | HTTPS + Frigate account (`admin` or `viewer`) |
| `5000` | internal access without account, not recommended (warning displayed) |

- 🔑 Self-signed certificate: fingerprint displayed, approved only once; refused if it changes
- 💾 "Stay signed in": password encrypted by the system (DPAPI, Keychain, GNOME Keyring or KWallet), automatic reconnection

## ⌨️ Shortcuts

| Shortcut | Action |
|---|---|
| `Space` | play / pause |
| `Ctrl/Cmd + Shift + S` | snapshot |
| `Ctrl/Cmd + Shift + E` | clip export |
| `Ctrl/Cmd + Shift + M` | sound |
| Right-click on the timeline | export the targeted event |

## 🧮 Technical overview

- Electron 44 + electron-vite, Vue 3, Pinia, Tailwind CSS 4
- `code/src/main` main process: Frigate requests, certificates, files, windows and walls, menu, updates
- `code/src/preload` `window.native` bridge (sandbox, context isolation)
- `code/src/renderer` interface: Frigate and WebRTC services, stores, components
- Security: requests restricted to the current Frigate server, navigation blocked, Electron Fuses enabled
- Releases: GitHub Actions builds Windows, macOS and Linux on every `v*` tag

## 🤝 Contributing

```bash
cd code
npm install
npm run mock     # mock Frigate server (127.0.0.1:5050 without account, :5051 with admin/admin)
npm run dev      # application in development
npm test         # Vitest tests
```

- 📦 Packages: `npm run dist:win`, `npm run dist:mac`, `npm run dist:linux`
- 🌍 Translations: `code/src/shared/locales/*.json`, French is the source language
- 📖 Details: [`code/README.md`](code/README.md) (in French)

## 📄 License

- **AGPL-3.0-or-later** ([`LICENSE`](LICENSE)), with two additional terms ([`ADDITIONAL_TERMS.md`](ADDITIONAL_TERMS.md)) that apply to copies and modified versions:
  - keep the project's attribution notice
  - mark any modified version as "alternative version of Desktop Viewer for Frigate"
- A distributed modified version remains free, with its source code
- Third-party components: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md), also in the app (Help → About → Licenses)
- Independent project, not affiliated with the authors of [Frigate](https://github.com/blakeblackshear/frigate)
