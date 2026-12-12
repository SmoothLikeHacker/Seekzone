# SeekZone — Web Edition (PWA)

The **exact same game as the Android app**, running in the browser. The game logic is not a
port or a copy: the web build compiles the **actual Kotlin engine sources** from the Android
app (`engine/`, `model/`, `util/GeoMath.kt`) to JavaScript via a Kotlin/JS module
(`../../webengine/`), so rules, zone shrink, tagging, items, admin powers and win conditions
are byte-for-byte the same logic. The UI is a HideZone-styled PWA (Leaflet map, public MQTT
relays for online rooms, GPS positioning, installable to the home screen).

Web version: **v9.5 WEB EDITION** (tracks the Android v9.5 engine).

## Files
| file | what |
|---|---|
| `index.html` | app shell; loads bundled libs + engine (UMD) + app.js |
| `app.js` | full UI: home / lobby / game / summary, shop, chat, admin powers, map |
| `style.css` | HideZone dark theme (black cards, thin borders, red/green/amber) |
| `SeekZone-webengine.js` + 2 kotlin-*.js | compiled Kotlin engine (from `webengine/`) |
| `libs/` | Leaflet + mqtt.js bundled locally (NO CDN dependency — works on networks that block CDNs) |
| `manifest.webmanifest`, `sw.js`, `icons/` | PWA install + offline shell |

## Run it locally
Any static server works (the service worker needs http(s), not file://):
```
cd apk/webapp
python -m http.server 8080
# open http://localhost:8080
```

## Deploy on GitHub (free, for your friends)
1. Create a GitHub repo, upload the **contents of this folder** (all files + `icons/`).
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder: `/ (root)` → Save.
3. Wait ~1 min; your game is live at `https://<you>.github.io/<repo>/`.
4. Friends open the link:
   - **iPhone (Safari):** Share button → **Add to Bookmarks… no — Add to Home Screen** → installs as an app with the SeekZone icon.
   - **Android (Chrome):** menu → **Install app** / "Add to Home screen".
5. Updates: replace files in the repo (or rerun the engine build below and re-upload `SeekZone-webengine.js`); returning players get the new version on next load (service worker bumps cache automatically when `sw.js` changes).

## Online play
Rooms use the same public MQTT relays the Android app's online mode uses
(`broker.hivemq.com`, `broker.emqx.io` over WebSocket). Host creates a zone code; friends join
with that code — on phone or browser. The host's browser runs the engine and streams state;
bots run on the host.

## Known browser limitations (hardware/platform, not logic)
- **No LAN mode** in browsers (no raw TCP/UDP sockets) — online relay only. The Android app keeps LAN.
- iPhone Safari: no vibration API → haptics cues are silent on iOS (sound cues still work where permitted).
- QR join is manual (type the zone code) — camera scanning not wired in the web build yet.
- Map tiles come from OpenStreetMap/Esri CDNs; if a CDN is blocked on a network the map falls back to whatever loads (same self-healing spirit as the app, simplified).

## Rebuilding the engine JS (after Android engine changes)
```
gradlew :webengine:compileProductionExecutableKotlinJs
copy webengine/build/compileSync/js/main/productionExecutable/kotlin/*.js  →  this folder
```
(The `webengine` module auto-copies the Android engine sources with a tiny platform-API
transform — UUID/System/String.format/Math → JS equivalents. Android sources are never edited
for the web build.)