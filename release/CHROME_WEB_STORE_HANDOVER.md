# GECKO — Chrome Web Store Publishing Handover (`v1.0.0`)

## 1. Release Package
- **Extension ZIP:** `release/gecko-extension-v1.0.0.zip` (packaged directly from `dist/` — contains `manifest.json`, `sidepanel.html`, `background.js`, `icons/`, and `assets/`).
- **Manifest Version:** `3` (`version: "1.0.0"`).
- **Permissions:** `sidePanel`, `storage` (no host permissions, no content scripts, no remote code).

---

## 2. Store Listing Copy

### Product Name
`Gecko — Arcade Game`

### Category
`Games` → `Arcade`

### Short Description (118 / 132 chars)
`Climb through 6 vibrant worlds in Chrome's Side Panel! Collect insects, unlock geckos, and beat daily challenges.`

### Detailed Description
**GECKO** is a fast, replayable vertical-climbing arcade game built right into your Chrome Side Panel.

Jump from ledge to ledge, catch insects to build score combos, dodge hazards, and climb as high as you can across **six distinct worlds** — each with its own atmosphere and gameplay twist:
- **Ancient Jungle** — Lush canopy ruins, mossy ledges, and fireflies.
- **Sunbaked Canyon** — Sandstone cliffs, crumbling ledges, and desert wind gusts.
- **Glacial Spires** — Icy platforms with low friction and snow gusts.
- **Magma Cavern** — Heated volcanic ledges and rising ember updrafts.
- **Neon Rooftops** — Cyberpunk skyline with electric speed surges and bouncing vents.
- **Cosmic Frontier** — Low-gravity celestial monoliths and stardust.

**Features:**
- **6 Playable Worlds** with unique visual themes and environmental mechanics.
- **Unlockable Geckos** with distinct silhouettes and palettes.
- **Daily & World Challenges** plus **World Mastery** progression.
- **Gecko Journal** tracking your Trophies, Geckos, Worlds, Fauna, and Records.
- **100% Offline & Local** — zero ads, zero accounts, zero tracking.

**Controls:**
- `A` / `D` or `Left` / `Right` Arrow: Move
- `W` / `Up` Arrow / `Space`: Jump (hold for higher jump)

---

## 3. Privacy Disclosure & Permissions

### Permission Justification
- **`sidePanel`**: Required to render the Gecko game inside Chrome's Side Panel.
- **`storage`**: Required to save player progression locally (`chrome.storage.local`), including unlocked geckos, unlocked worlds, achievements, daily/world challenges, mastery stats, and run history.

### Privacy Disclosure
Gecko does **not** collect, transmit, or share any personal data. All game state and progression are stored locally on the user's device via `chrome.storage.local` (with `localStorage` fallback). There are no analytics, no user accounts, no remote servers, and no third-party tracking.

---

## 4. Final QA & Known Limitations
- **Verified:** `npx tsc --noEmit` and `npm run build` (`tsc && vite build`) exited with code `0`. `dist/` contains no source maps or development files.
- **Known Limitation:** `AdventureEngine` and `ADVENTURE_LEVELS` (`src/game/adventure/`) are implemented at the engine/save level but intentionally not exposed in the Classic Climb UI for `v1.0.0` to keep the primary arcade experience focused.
- **Manual Check Before Submission:** Load `dist/` (or unzip `release/gecko-extension-v1.0.0.zip`) via `chrome://extensions` → **Load unpacked** and verify Side Panel gameplay, sound mute, and persistence across browser restarts.

---

## 5. Chrome Web Store Submission Checklist
1. Open the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
2. Click **New Item** and upload `release/gecko-extension-v1.0.0.zip`.
3. Paste the **Short Description**, **Detailed Description**, and **Category** (`Games > Arcade`) from Section 2.
4. Upload the 128×128 store icon (`public/icons/icon128.png`) and Side Panel screenshots captured from `chrome://extensions`.
5. Complete the **Privacy** tab using Section 3 (Single Purpose: Side Panel arcade climbing game; no user data collected/transmitted).
6. Submit for review.
