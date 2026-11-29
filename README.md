# MISSION-Today  ----Website and Mobile Application 

MISSION-Today is a demo task planner for organizing daily work. It combines a date-based calendar, task tracking, focus tools, reminders, music search, mini-games, and PDF export in one React web application.
##Download the .Apk file to use in your Smartphone (DEMO-Application) 
## Live website

Visit **[MISSION-Today on GitHub Pages](https://sanchitjadhav007.github.io/MISSION-Today/)**.

## Features

- **Calendar and tasks:** Browse dates and view tasks scheduled for each day.
- **Task management:** Create tasks, choose a date, pin important tasks, and track their status.
- **Reminders:** Set a reminder time for a task. Browser notifications require permission; browser delivery can be delayed if the page or device is inactive.
- **Task focus page:** Use a configurable timer, save notes, and draw a diagram with color, eraser, undo, and redo controls.
- **PDF export:** Export task details, notes, and diagrams to PDF.
- **Music:** Search for music videos using the YouTube Data API and play them with the embedded YouTube player.
- **Mini-games:** Play 2048, Memory Match, Sliding Puzzle, Tic-Tac-Toe, and Minesweeper.
- **Appearance:** Choose light or dark theme and select a mood, or let the app choose one based on active tasks.
- **Local persistence:** Tasks, notes, drawings, theme, and preferences are stored in the browser's local storage.

The app does not currently have user accounts or cloud synchronization. Data saved in one browser profile is not automatically available in another.

## Technology

- React 18
- Vite 8
- JavaScript and CSS
- YouTube Data API v3 and YouTube embedded player
- jsPDF for PDF generation
- Capacitor packages for native-platform notification and file-system integrations

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git, if cloning the repository

The GitHub Pages workflow currently uses Node.js 20.

## Run locally

Clone the repository and install its locked dependencies:

```sh
git clone https://github.com/Sanchitjadhav007/MISSION-Today.git
cd MISSION-Today
npm ci
```

Start the Vite development server:

```sh
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## YouTube API key

Music search requires a YouTube Data API v3 key. The rest of the task-planning features can be used without one.

1. Create a project in Google Cloud Console.
2. Enable **YouTube Data API v3** and create an API key.
3. Restrict the key to the YouTube Data API and, where possible, to the website's allowed HTTP referrers.
4. Either enter the key on the Music page, or create a local `.env` file:

   ```powershell
   Copy-Item .env.example .env
   ```

   Edit `.env` and set:

   ```dotenv
   VITE_YOUTUBE_API_KEY=YOUR_API_KEY_HERE
   ```

   Restart the development server after changing `.env`.

Vite embeds `VITE_` variables in the client-side JavaScript bundle. A key placed in `.env` is therefore visible to website users; it is not a private server-side secret. Restrict the key and usage in Google Cloud Console. If entering the key in the Music page, the app saves it in that browser's local storage.

## Build and preview

Create a production build:

```sh
npm run build
```

Vite writes the deployable static site to `dist/`. To serve that build locally:

```sh
npm run preview
```

There is no `npm run deploy` script. Deployment is handled by GitHub Actions.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the project and deploys `dist/` to GitHub Pages:

- Push a commit to the `main` branch to deploy automatically.
- Or open **Actions → Deploy to GitHub Pages → Run workflow** and select `main`.

In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The Vite base path is configured for this repository at `/MISSION-Today/`.

## Privacy and permissions

- Tasks, notes, drawings, theme, and preferences are kept in local storage on the current browser/device. Clearing site data can delete them.
- Browser reminders require notification permission and may be affected by browser and device background limits. Native notification integration is used when the app is running in a supported Capacitor native environment.
- Music searches send the search query and API key to Google. Playing videos may connect to YouTube. YouTube services and content are governed by Google's and YouTube's terms and privacy policies.
- PDF files are generated on the device and saved, shared, or downloaded using the browser or native platform's available options.

## Project layout

```text
.
├── .github/workflows/deploy.yml  # GitHub Pages deployment
├── src/
│   ├── components/               # Reusable UI components
│   ├── games/                    # Mini-game implementations
│   ├── hooks/                    # React hooks, including YouTube playback
│   ├── pages/                    # Main app pages
│   ├── App.jsx                   # App layout and navigation
│   ├── exportPdf.js              # PDF generation and delivery
│   ├── reminders.js              # Browser and native reminders
│   └── utils.js                  # Shared helpers and local persistence
├── index.html
├── package.json
└── vite.config.js
```

## Available npm scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

