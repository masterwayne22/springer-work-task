# SalesPulse — Sales Dashboard 2022–2024

A production-grade sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**. Data is inspired by the [Kaggle Superstore Dataset](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final).

---

## Features

- **Year Selector** — Toggle between 2022, 2023, and 2024 sales data
- **KPI Cards** — Total Revenue, Profit, and Units Sold with YoY % change badges
- **Multiple Chart Types** — Switch between Bar, Line, and Pie charts (Recharts)
- **Custom Sales Filter** — Input a minimum threshold to filter months below a sales target
- **Year-over-Year Comparison** — Multi-line chart overlaying all three years
- **Monthly Table** — Detailed breakdown with margin color-coding
- **Atomic Design** — Components structured as Atoms → Molecules → Organisms → Templates

---

## Atomic Design Structure

```
components/
├── atoms/           # Smallest building blocks
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   └── StatNumber.tsx
├── molecules/       # Composed from atoms
│   ├── KpiCard.tsx
│   ├── YearSelector.tsx
│   ├── ChartTypeSwitcher.tsx
│   └── SalesFilter.tsx
├── organisms/       # Complex UI sections
│   ├── SalesChart.tsx
│   ├── KpiRow.tsx
│   ├── SalesTable.tsx
│   └── YoYComparisonChart.tsx
└── templates/
    └── DashboardLayout.tsx

app/
├── page.tsx              # Redirects to /dashboard
├── layout.tsx
└── dashboard/
    └── page.tsx          # Main interactive dashboard

lib/
└── salesData.ts          # Mock dataset + helpers
```

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 15+ | App Router |
| TypeScript | 5+ | Type safety |
| Tailwind CSS | 4+ | Styling |
| Recharts | Latest | Charts |
| Lucide React | Latest | Icons |

---

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/sales-dashboard.git
cd sales-dashboard
npm install
npm run dev
```

Open http://localhost:3000 — redirects to /dashboard automatically.

### Production Build

```bash
npm run build
npm start
```

---

## Data Source

Mock data modelled on the **Kaggle Sample Superstore Dataset**:
https://www.kaggle.com/datasets/vivek468/superstore-dataset-final

---

## Enhancements Implemented

- Custom Filter Input — set minimum monthly sales threshold
- Multiple Chart Types — Bar, Line, Pie switchable
- YoY Comparison Chart — overlay all three years
- Profit Margin badges — color-coded in the monthly table

