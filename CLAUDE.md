# NEOGUARD Clinical — Project Context

## What this project is
A Next.js clinical dashboard prototype for **NEOGUARD**, a medical IP that predicts **Small-for-Gestational-Age (SGA)** risks in fetuses. Built for Dr. Izzat (Consultant Obstetrician).

---

## Tech stack
- **Next.js 15** with App Router (`app/` directory, no `src/`)
- **TypeScript**
- **Tailwind CSS v3**
- **lucide-react** for icons
- **Inter** font via `next/font/google`

---

## Project structure
```
ClaudeCode/
├── CLAUDE.md               ← this file
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── app/
    ├── globals.css         ← Tailwind directives only
    ├── layout.tsx          ← root layout, metadata title = "NEOGUARD Clinical"
    └── page.tsx            ← entire dashboard (single page, "use client")
```

---

## What the dashboard does

### Visual design
- Clean hospital SaaS look — slate grays, medical blue (blue-600), white cards, slate-50 background
- Sticky top nav: NEOGUARD logo (Shield icon) + "Dr. Izzat / Consultant Obstetrician" mock profile + bell icon
- Footer with prototype disclaimer

### Layout
Two-panel layout side by side on desktop (stacks on mobile):
- **Left panel** — Patient parameter input form
- **Right panel** — Clinical assessment output

### Left panel inputs
| Field | Unit | Default value |
|---|---|---|
| Maternal Age | years | 28 |
| Gestational Age | weeks | 28 |
| Estimated Fetal Weight (EFW) | grams | 1100 |
| Systolic BP | mmHg | 135 |
| Diastolic BP | mmHg | 88 |

Prominent "Run Risk Assessment" button (blue-600, full width).

### Right panel — risk logic
```typescript
const isHighRisk = efw < 1200 && gestationalAge <= 28 && systolicBP > 130;
const riskScore = isHighRisk ? 87 : 12;
```

- Before assessment: "Awaiting Assessment" placeholder with stethoscope icon
- After assessment:
  - Huge risk percentage (text-8xl font-black) — red for High Risk, green for Low Risk
  - Color-coded badge (HIGH RISK / LOW RISK)
  - 3 indicator chips: EFW (normal/low), Systolic BP (normal/elevated), GA (normal/≤28 wks)
  - "Recommended Clinical Action" bullet list:
    - **High Risk**: immediate obstetric review, corticosteroids, urgent scan, alert neonatal team
    - **Low Risk**: routine monitoring, repeat scan at 32 weeks, dietary counselling

### Default values demonstrate High Risk on first click
EFW 1100 < 1200 ✓, GA 28 ≤ 28 ✓, SBP 135 > 130 ✓ → **87% HIGH RISK**

---

## Status

### Environment
- Node.js v22.22.3 installed ✓
- npm 10.9.8 installed ✓
- `npm install` completed — `node_modules` present ✓
- Dev server confirmed working on **http://localhost:3000** ✓

### To start the dev server
```bash
# In C:\Users\rizqi\Desktop\ClaudeCode
npm run dev
```

Then open **http://localhost:3000**

---

## Changelog
| Date | Change |
|---|---|
| 2026-05-14 | Initial build — dashboard scaffold, risk logic, two-panel layout |
| 2026-05-15 | Confirmed Node.js installed, `npm install` done, dev server running |

---

## What's next / possible improvements
- Add more risk factors to the scoring model
- Add patient name / ID field
- Add a history/log panel for previous assessments
- Add chart visualisation (e.g. fetal growth curve)
- Export report as PDF
