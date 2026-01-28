# Seeking Alpha Card

A financial card component featuring ratings summary, factor grades, and quant ranking. Includes premium/non-premium user handling, skeleton loaders, and comprehensive test coverage.

## Tech Stack

- **Frontend**: Vite + React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Data Fetching**: @tanstack/react-query
- **Testing**: Vitest + React Testing Library + MSW
- **Linting**: ESLint + Prettier
- **Containerization**: Docker + Docker Compose

## Getting Started

### Docker

Run the app without installing dependencies locally:

```bash
docker compose up --build
```

Visit http://localhost:3000

or, alternatively

### Prerequisites

- Node.js 20+
- pnpm

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Visit http://localhost:5173

### Production Build

```bash
pnpm build
pnpm preview
```

## Testing

```bash
# Run tests once
pnpm test

# Run tests in watch mode
pnpm test:watch
```

15 tests covering:

- Data rendering for each card component (ratings, factor grades, quant ranking)
- Color coding for ratings and grade badges
- Premium/non-premium user logic and override behavior
- Loading states (empty during /user fetch, skeletons before card data)

## Project Structure

```
src/
├── api/
│   ├── client.ts              # Fetch wrapper with error handling
│   └── queries.ts             # React Query hooks (useUser, useRatingsSummary, etc.)
├── components/
│   ├── Card.tsx               # Reusable card wrapper
│   ├── Skeleton.tsx           # Loading skeleton components
│   ├── RatingsSummary.tsx     # SA Analysts, Wall Street, Quant ratings
│   ├── FactorGrades.tsx       # Factor grades table with Now/3M/6M columns
│   ├── QuantRanking.tsx       # Sector/industry rankings
│   ├── RightRail.tsx          # Orchestrates all cards, handles premium logic
│   ├── *.test.tsx             # Colocated component tests
│   └── index.ts               # Barrel exports
├── test/
│   ├── mocks/
│   │   ├── handlers.ts        # MSW request handlers
│   │   └── server.ts          # MSW server setup
│   └── setup.ts               # Test environment configuration
├── types/
│   └── api.ts                 # TypeScript types for API responses
├── App.tsx                    # Main app with premium toggle
└── main.tsx                   # Entry point with QueryClientProvider
```

## Architecture Notes

### Premium Logic

- Fetches `/user` endpoint to determine initial premium status
- UI toggle allows overriding premium state (Auto → ON → OFF → Auto cycle)
- Premium users see: Ratings Summary + Factor Grades + Quant Ranking
- Non-premium users see: Quant Ranking only
- While `/user` is loading, nothing is rendered — we don't know yet whether to show 1 or 3 cards, so showing skeletons would cause layout shifts when the actual count is revealed

### API Normalization

The factor grades endpoints return inconsistent response shapes:

- `/factor-grades/now` → `{ [factor]: { current: grade } }`
- `/factor-grades/3m` → `{ [factor]: grade }`
- `/factor-grades/6m` → `{ data: [[factor, grade], ...] }`

The `useFactorGrades` hook fetches all three in parallel and normalizes them into a unified format:

```typescript
{ [factor]: { now: grade, threeMonths: grade, sixMonths: grade } }
```

### Code Splitting

Vendor chunks are split via Vite's `manualChunks`:

- `react-vendor` (react, react-dom)
- `query-vendor` (@tanstack/react-query)

Card components are imported statically — `React.lazy()` would be overkill given their tiny size (~2 kB each). Worth adding if the rail grows significantly.

## Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `pnpm dev`        | Start development server            |
| `pnpm build`      | TypeScript check + production build |
| `pnpm preview`    | Preview production build            |
| `pnpm lint`       | Run ESLint                          |
| `pnpm test`       | Run tests once                      |
| `pnpm test:watch` | Run tests in watch mode             |
