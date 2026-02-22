# ArtemisFlow

<p align="left">
  <img src="./public/artemisflow-icon.png" alt="ArtemisFlow icon" width="88" />
</p>

ArtemisFlow is a local-first job tracker designed for speed, privacy, and zero-friction usage.

## Project

- No login required
- No backend required for job data
- Data saved directly in the browser
- CSV export for Google Sheets/Excel

Pipeline phases:

- `Applications`
- `HR Interview`
- `Tech Interview`
- `Other Interview`
- `Offer`
- `Deny`
- `Ghost`

Key behavior:

- Click a card to open the right-side details panel.
- Update fields and move jobs between phases in-place.
- `Deny` and `Ghost` are lock states (move-only, no edit/delete).
- Welcome modal explains local-only storage and cache-clear risk.

## Stack

- `Next.js 14`
- `React 18`
- `TypeScript`
- `Tailwind CSS`
- Browser `localStorage` (persistence)

## Architecture Decisions (Why)

- `localStorage`: private, instant, and account-free.
- No backend for job records: simpler deployment and true local ownership of data.
- Monolith UI app: easier maintenance and faster iteration for a single product.
- CSV export.

## Data Persistence

Local keys used:

- `artemisflow.jobs.v1`
- `artemisflow.welcome.v1`

If the browser/site data is cleared, the saved records are removed.

## Run Locally

```bash
npm install
npm run dev
```

Open: `http://localhost:4321`

## Scripts

- `npm run dev` - development server on `4321`
- `npm run build` - production build
- `npm run start` - production server on `4321`

## About Me

Built by **Renan Botasse**.

- GitHub: [github.com/renanbotasse](https://github.com/renanbotasse)
- LinkedIn: [linkedin.com/in/renanbotasse](https://www.linkedin.com/in/renanbotasse/)
- HackerNoon: [hackernoon.com/u/renanb](https://hackernoon.com/u/renanb)
