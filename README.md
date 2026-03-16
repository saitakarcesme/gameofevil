# gameofevil

`gameofevil` is a desktop narrative horror prototype built with Electron, plain HTML/CSS, and modular JavaScript. The whole game takes place inside a hostile terminal window that treats the player like an accomplice, pushing them through four escalating moral decisions and sixteen possible endings.

The current build is playable on macOS and Windows through Electron packaging, and the local project runs with the usual development flow:

```bash
npm install
npm start
```

## What the game does

- Presents the story as a locked terminal session on a fake desktop.
- Tracks three visible pressure meters: balance, influence level, and global risk.
- Branches through `2 -> 4 -> 8 -> 16` choices/endings.
- Stores progress locally with `localStorage`, including unlocked endings and the latest unfinished session.
- Supports both English and Turkish from the same codebase.
- Uses a looping background audio bed, popup notifications, glitch effects, screen shake, and a broken-screen ending state.

## Language support

The game currently ships with two complete language packs:

- English
- Türkçe

Language selection appears on first launch. The chosen language is saved locally and reused on the next run. You can also switch languages later from the in-game settings panel.

## Running locally

### Requirements

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Start the desktop app

```bash
npm start
```

## Packaging

The project is already wired for `electron-builder`.

```bash
npm run build
```

Configured targets:

- macOS: DMG / app bundle
- Windows: NSIS installer

Cross-building may still need the usual platform-specific signing or host tooling, depending on where the build is produced.

## Controls

### Menu and navigation

- `N` starts a new game
- `C` continues the latest unfinished run
- `G` opens the endings gallery
- `S` opens settings
- `R` triggers a refusal response
- `Enter` or `Space` advances gated story beats when the game is waiting for acknowledgement

### Choices

- `1` and `2` pick the visible dilemma option
- Mouse input works everywhere in the UI

During a locked run, closing the window is intentionally denied by the game and turned into an in-world event. To exit cleanly, use the app quit command from the menu bar or the settings panel.

## Project structure

```text
gameofevil/
  package.json
  main.js
  preload.js
  README.md
  src/
    index.html
    styles.css
    renderer.js
    story.js
    endings.js
    notifications.js
    effects.js
    saveSystem.js
    i18n.js
    locales/
      en.js
      tr.js
    assets/
      audio/
        ambient-tension.wav
```

## Notes on the implementation

- The story and endings are authored as structured data, not placeholders.
- UI text is pulled through a small localization layer so the visible interface does not mix languages.
- Notification history is preserved in-session so major alerts can be reviewed from settings.
- Background music is handled with the native `Audio` API in the renderer, without extra runtime dependencies.
- Save data stays local to the machine through `localStorage`.

## Current status

This repository is a polished prototype rather than a finished commercial release. The core loop, branching paths, language support, endings gallery, save/load flow, and desktop packaging are all in place, but there is still room to keep tuning the writing, sound design, and presentation.
