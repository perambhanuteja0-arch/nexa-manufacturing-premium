# Nexa Manufacturing — React landing page

Responsive, single-page React application for Nexa Manufacturing. Built with React 18 and Vite, using the supplied approved copy, design specification, logo and manufacturing illustration.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
```

Open two terminals:

```bash
# Terminal A — local registration API
npm run api
```

```bash
# Terminal B — Vite development server
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Vite proxies `/api` requests to the local API on port `4174`.

## Tests and production build

```bash
npm run test:api
npm run build
npm run preview
```

The API tests exercise valid submissions and validation failures. The production build is emitted to `dist/`.

## Project structure

```text
src/
  components/
    Header.jsx
    Hero.jsx
    Capabilities.jsx
    Approach.jsx
    RegistrationForm.jsx
    Footer.jsx
  styles/
    global.css
    Header.module.css
    Hero.module.css
    Capabilities.module.css
    Approach.module.css
    RegistrationForm.module.css
    Footer.module.css
  App.jsx
  main.jsx
api/
  local-server.mjs
  register-handler.mjs
  register.js
public/assets/
  nexa-logo.png
  manufacturing-illustration.png
  manufacturing-team.jpg
  production-floor.jpg
  engineering-detail.jpg
tests/
  api.test.mjs
```

The hero photography is stored locally in `public/assets/` and was sourced from Unsplash (photo IDs `1581091226825-a6a2a5aee158`, `1581092160562-40aa08e78837`, and `1581092580497-e0d23cbdf1dc`).

## Registration endpoint

The form uses controlled React state, client-side validation and `POST /api/register`. The endpoint validates the request and returns an acknowledgement. **It does not store personal data, create a CRM lead, or send email/messages.** Production persistence and notification integrations are outside this assignment's supplied API fixture.

For Vercel, `api/register.js` is provided as a serverless function and `vercel.json` routes the API request and SPA paths. Deploy the repository as a Vite project with the default build command `npm run build` and output directory `dist`.

## Accessibility and responsive behavior

- Semantic header, navigation, main, sections, form and footer landmarks.
- Labeled fields, inline validation messages, live submission status and visible keyboard focus.
- Keyboard-operable mobile navigation toggle.
- Responsive layouts intended for 320, 390, 768, 1200 and 1440px viewports.
- Reduced-motion preference is respected.

## Verification record

Run browser checks at the required viewport widths and record actual outcomes before final submission. Run Lighthouse against the deployed HTTPS URL and enter the measured score in `COMPLETION_NOTE.txt`. Do not report tests or scores that have not been run.
