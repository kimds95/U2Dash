# CLAUDE.md — U2Dash Project Standards

## Tech Stack

| Layer       | Choice                     | Version  |
|-------------|----------------------------|----------|
| Framework   | React                      | ^18.2    |
| Language    | TypeScript                 | ^5.2     |
| Build tool  | Vite                       | ^5.1     |
| Styling     | Tailwind CSS               | ^3.4     |
| Charts      | Recharts                   | ^2.10    |
| Icons       | lucide-react               | ^0.312   |
| Package mgr | npm                        | —        |

---

## Coding Standards

### TypeScript
- Strict mode is enabled (`"strict": true` in `tsconfig.json`). Never disable it.
- Prefer explicit prop interfaces over inline types for every component.
- Avoid `any`. Use `unknown` and narrow with type guards when shape is uncertain.
- Use named exports for components; default exports only for page/route-level files.

### React
- Functional components only; no class components.
- Keep components focused on a single responsibility. Split when a file exceeds ~150 lines.
- Co-locate component-specific helpers inside the same file unless shared.
- No `useEffect` for derived state — compute it inline or use `useMemo`.

### File & Folder Conventions
```
src/
  components/   # One file per component, PascalCase
  data/         # Static mock data or data-fetching hooks
  App.tsx       # Root component
  main.tsx      # React DOM entry
  index.css     # Global styles (Tailwind directives)
```

### Styling (Tailwind)
- Use Tailwind utility classes exclusively; no inline `style` unless passing dynamic
  values (e.g. chart colors derived from data).
- Background palette:
  - Page background: `bg-[#0d1117]`
  - Card surface:    `bg-[#161b22]`
  - Card border:     `border-[#30363d]`
  - Grid lines:      `#21262d`
- Accent colours (chart palette):
  ```
  cyan-400  #22d3ee  — primary metric / sales
  indigo-400 #818cf8 — secondary metric / units
  emerald-400 #34d399 — positive trend
  orange-400 #fb923c — platform / warnings
  pink-400  #f472b6  — auxiliary series
  ```

### Charts (Recharts)
- Always wrap charts in `<ResponsiveContainer>` with explicit `height`.
- Provide a `CustomTooltip` component styled to match the dark theme.
- Hide default axis lines and tick lines (`axisLine={false}`, `tickLine={false}`).
- Use `CartesianGrid` with `stroke="#21262d"` and `strokeDasharray="3 3"`.

### Currency Formatting
- All monetary values are Korean Won (₩).
- Use helper pattern: `₩{(v / 1_000_000).toFixed(0)}M` for millions,
  `₩{(v / 1_000_000_000).toFixed(2)}B` for billions.

---

## Preferred Libraries

| Purpose            | Library          | Notes                              |
|--------------------|------------------|------------------------------------|
| Charts             | recharts         | Composable, good TypeScript support |
| Icons              | lucide-react     | Consistent stroke-based SVG icons  |
| Styling            | tailwindcss      | Utility-first, no CSS files needed |
| HTTP (future)      | axios or fetch   | Prefer native fetch for simple GETs |
| State (future)     | zustand          | Lightweight, no boilerplate        |
| Testing (future)   | vitest + RTL     | Matches Vite config naturally       |

---

## Development Workflow

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:5173
npm run build      # type-check + production build
npm run preview    # serve production build locally
npm run lint       # ESLint check
```

---

## Adding New Dashboard Panels

1. Create `src/components/YourChart.tsx`.
2. Add or extend mock data in `src/data/mockData.ts`.
3. Import and place the component inside `src/components/Dashboard.tsx` grid.
4. Keep the card shell consistent:
   ```tsx
   <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
   ```
