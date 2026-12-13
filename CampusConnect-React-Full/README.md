# CampusConnect — Full React Application

This version converts the complete supplied CampusConnect frontend into React. The original visual design and the frontend demo behavior are retained, while page rendering and interactions are handled through React components, props, state, and event handlers.

## Project structure

```text
src/
├── components/
│   ├── Auth.jsx
│   ├── LoadingScreen.jsx
│   └── Portal.jsx
├── data/
│   └── events.js
├── styles/
│   └── style.css
├── App.jsx
└── main.jsx
index.html
package.json
```

## Run in VS Code

1. Extract this ZIP file.
2. Open the extracted `CampusConnect-React-Full` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL shown by Vite.

To create a production build, run `npm run build`.

## React conversion notes

- React owns the complete application from the loading screen through login/register and the full portal.
- Event cards, registrations, calendar days, announcements, and navigation items are rendered from React data.
- Search, category/date filtering, event details, registration/cancellation, profile editing, adding events, theme toggle, mobile navigation, login/register, and toast messages use React state and handlers.
- There is no `dangerouslySetInnerHTML`, inline HTML event handler, external legacy `script.js`, or direct DOM-based rendering.
- The supplied portal is a single-page website, so its navigation uses section anchors rather than adding unnecessary page routing.

## Demo limitations

The original project is a frontend-only demonstration. Authentication and event data use browser `localStorage`; there is no server, database, real password security, or production authentication. The Admin section remains part of the demo portal and is not protected by a backend role system.
