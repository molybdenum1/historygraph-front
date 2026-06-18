# HistoryGraph AI Frontend

Next.js frontend for generating, reviewing, approving, and rejecting historical drafts.

## Commands

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app expects the backend at `NEXT_PUBLIC_API_URL`, defaulting to `http://localhost:3000`.

## Structure

```text
src
├── app
│   ├── drafts
│   │   ├── [id]
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
├── components
│   └── ui
├── features
│   ├── agent
│   ├── drafts
│   ├── entities
│   └── graph
└── lib
    └── api
```

The app uses feature folders for API functions, React Query hooks, schemas, and components.

## Graph Visualization

`/graph` uses React Flow through `@xyflow/react`.

Feature files:

```text
src/features/graph
├── api
│   └── graphApi.ts
├── components
│   ├── GraphCanvas.tsx
│   ├── GraphFilters.tsx
│   ├── HistoryGraphNode.tsx
│   └── NodeDetailsPanel.tsx
├── hooks
│   └── useGraph.ts
└── types
    └── graph.ts
```

The graph fetches `GET /graph`, renders typed entity nodes, labels relation edges, supports pan/zoom/fit view/minimap, filters by entity type, and fetches `GET /entities/:id` when a node is selected.
