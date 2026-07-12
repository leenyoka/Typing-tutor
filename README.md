# Typing Tutor

A touch-typing tutor with a home-row typing course, a WordTris-style falling-word typing
game, per-finger hand guidance on an on-screen keyboard, and progress tracking. This repo
has two versions:

- **[`Typing Tutor/`](Typing%20Tutor/)** — the original Windows desktop app (WPF, .NET 8)
- **[`typing-tutor-web/`](typing-tutor-web/)** — a browser version (Angular) with the same
  features, storing progress locally in the browser

## Screenshots

| | |
|---|---|
| ![Login](screenshots/1-login.png) | ![Main menu](screenshots/2-hub.png) |
| Login / guest access | Main menu with hand + keyboard guidance |
| ![Practice session](screenshots/3-practice-session.png) | ![Results](screenshots/4-results.png) |
| Live practice — hands show which finger to use next | Post-session results |
| ![Progress](screenshots/5-progress.png) | ![WordTris](screenshots/6-wordtris.png) |
| Per-skill progress and test history | WordTris typing game |
| ![Options](screenshots/7-options.png) | |
| Settings | |

## Features

- Guided touch-typing lessons by skill (home row, all rows, shifting, punctuation, symbols,
  numpad) and free-text practice on your own text
- Timed typing tests with WPM/CPM, accuracy, and per-finger/hand breakdowns
- On-screen keyboard and hand illustrations that highlight exactly which finger to use for
  the next key, including Shift-key guidance for capitals and symbols
- Difficult-key tracking across sessions
- A WordTris falling-word typing game
- Per-user progress history (best speed/accuracy per skill, recent test log)
- Guest mode (no account needed) or registered accounts with saved progress

## Desktop app (`Typing Tutor/`)

WPF, targeting **.NET 8** (`net8.0-windows`). Data (users, skills, test history, settings) is
stored locally in a **SQLite** database (`Database/TouchTyping.db`), migrated from the
original Access `.mdb` via the scripts in `Database/migrate-mdb-to-sqlite/`.

```powershell
cd "Typing Tutor"
dotnet build "Typing Tutor.sln"
dotnet run --project "Typing Tutor/Typing Tutor.csproj"
```

Requires the [.NET 8 SDK](https://dotnet.microsoft.com/download) and Windows (WPF).

## Web app (`typing-tutor-web/`)

Angular, with all progress and settings stored in the browser's `localStorage` — no backend
required.

```bash
cd typing-tutor-web
npm install
npm start
```

Then open `http://localhost:4200`.

## Repo layout

```
Typing Tutor/           WPF desktop app (.NET 8)
  BussinessLayer/        Data layer (SQLite via Microsoft.Data.Sqlite)
  Typing Tutor/           WPF UI project
    Database/              SQLite database + migration tooling
    Drills/                 Practice lesson text
typing-tutor-web/       Angular web app
  src/app/core/           Storage, auth, session, and keyboard/finger-mapping logic
  src/app/features/       Screens (auth, tutor, results, progress, learn, wordtris, options)
  src/app/shared/          Reusable keyboard/hand components
screenshots/           Screenshots used in this README
```
