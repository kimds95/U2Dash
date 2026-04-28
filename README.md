# U2Dash — Mask Company CRM Dashboard

A Geckoboard-style single-page CRM dashboard built for a South Korean mask company.
It visualises key sales metrics, product mix, platform distribution, and the
relationship between Seoul air quality (PM2.5) and mask demand.

---

## Live Panels

| Panel | Description |
|---|---|
| **KPI Cards** | Total Revenue (YTD), Units Sold, Average Order Value, Top Platform |
| **Total Sales by Week** | 16-week bar + line combo chart (revenue & units) |
| **Sales by Product** | Horizontal bar chart across KF94, KF80, Surgical, KF-AD, Kids |
| **Sales by Platform** | Donut chart — Coupang, Naver Shop, Direct, G-Market, Kakao |
| **Weather vs Sales** | Monthly overlay of Seoul PM2.5, temperature, and mask sales (May 2024 – Apr 2025) |
| **Recent Orders** | Latest 5 orders with platform, product, quantity, and amount |

---

## Tech Stack

- **React 18** + **TypeScript** — component UI
- **Vite 5** — build & dev server
- **Tailwind CSS 3** — utility-first dark theme
- **Recharts 2** — all chart visualisations
- **lucide-react** — icons

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
# → http://localhost:5173

# 3. Production build
npm run build
npm run preview
```

---

## Project Structure

```
U2Dash/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── CLAUDE.md          # Coding standards & tech decisions
├── README.md          # This file
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── mockData.ts          # All mock data (replace with real API)
    └── components/
        ├── Dashboard.tsx        # Grid layout & composition
        ├── MetricCard.tsx       # Reusable KPI card
        ├── WeeklySalesChart.tsx # Bar + line combo
        ├── SalesByProductChart.tsx
        ├── SalesByPlatformChart.tsx
        ├── WeatherSalesChart.tsx
        └── RecentOrdersTable.tsx
```

---

## Data Notes

All data is **mock / illustrative** — replace `src/data/mockData.ts` with real API
calls when connecting to a backend.

**Weather correlation insight:** PM2.5 levels in Seoul show a strong positive
correlation with mask sales (r ≈ 0.91).  Peak demand occurs during spring yellow
dust season (March–April) and winter smog (November–January).

---

## Extending the Dashboard

See [CLAUDE.md](./CLAUDE.md) for coding standards, the colour palette, chart
conventions, and instructions on adding new panels.
