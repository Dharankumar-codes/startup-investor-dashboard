# VentureConnect — Startup Investor Dashboard

A responsive frontend equity-research and dealflow analytics application built with **React 19, Vite, Tailwind CSS v4, React Router v7, Context API, Recharts, and browser `localStorage`**.

- **GitHub Repository:** `https://github.com/<your-username>/startup-investor-dashboard`
- **Live Demo (Vercel):** `https://your-startup-investor-dashboard.vercel.app`

> **Dataset Notice:** All startup profiles, financials, deal pipeline records, and user accounts come from a **clearly labelled sample venture dataset** initialized and persisted locally in `localStorage`.

---

## Core Features

### Investor Workspace (`/investor/*`)
- **Investor Overview (`/investor/dashboard`):** Live portfolio KPIs computed from dataset records, **Recharts** Portfolio Aggregate Monthly Revenue bar chart, and **Recharts** Sector Allocation donut chart.
- **Startup Discovery (`/investor/explore`):** Instant search across startup name, sector, founder, or city; multi-criteria filters (Industry/Category, Funding Stage, Minimum Funding, Minimum Score, Sort Order); loading skeletons; and empty states.
- **Startup Comparison (`/investor/compare`):** Side-by-side comparison matrix (up to 4 startups) covering Valuation, Total Funding, ARR Revenue, YoY Growth, Stage, Burn Rate, Employees, and Rating, paired with a responsive **Recharts** grouped benchmark bar chart.
- **Saved Watchlist (`/investor/watchlist`):** Persistent bookmarking synced across cards, detail pages, sidebar badges, and `localStorage`.
- **Deal Pipeline (`/investor/deals`):** Visual Kanban stage board (*Interested → Contacted → Meeting → Due Diligence → Negotiation → Invested → Passed*).

### Founder & Shared Workspace
- **Founder Dashboard (`/founder/dashboard`):** Valuation, target raise, incoming investor proposals, and Recharts monthly revenue & user growth charts.
- **Post & Manage Startup (`/founder/startup`, `/founder/startup/new`):** Publish new sample startup profiles into `localStorage` or edit existing pitch details.
- **Investment Memorandum (`/startup/:id`):** Detailed problem/solution thesis, financial metrics, monthly revenue chart, watchlist/compare toggles, and investment interest modal.
- **Messaging, Meetings & Profile (`/messages`, `/meetings`, `/notifications`, `/profile`):** Complete interactive demo workflows with role switching between `INVESTOR` and `FOUNDER`.

---

## Technology Stack

- **Framework:** React 19 + Vite + JavaScript ES6+
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (`react-router-dom`)
- **State Management:** React Context API (`AuthContext`, `AppDataContext`) + `localStorage`
- **Charts:** Recharts (`BarChart`, `PieChart`, `ResponsiveContainer`)
- **Icons:** React Icons (`react-icons/fi`)
- **Deployment:** Vercel (SPA rewrite configured in `vercel.json`)

---

## Local Installation & Commands

```bash
git clone https://github.com/<your-username>/startup-investor-dashboard.git
cd startup-investor-dashboard

npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build & Lint
```bash
npm run lint
npm run build
```

---

## Vercel Deployment

1. Push this directory as an independent repository to GitHub.
2. Import the repository in **Vercel** (Framework Preset: **Vite**).
3. Build Command: `npm run build`, Output Directory: `dist`.
4. `vercel.json` is preconfigured to rewrite all routes to `/index.html` for React Router refresh support.

---

## Screenshots

> Add actual screenshots of the Investor Dashboard, Startup Discovery, Startup Comparison, and Investment Memorandum after deployment.
