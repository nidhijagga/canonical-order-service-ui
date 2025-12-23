## Canonical Order Service UI

Single-screen React app that surfaces canonical order records fetched from `GET /orders`.

### Features
- Fetches paginated order data from the configured API and renders it as a compact table.
- Displays the key business fields requested (order name, email, ship-to hash, line count, total).
- Includes lightweight pagination controls (previous/next) plus robust loading and error states.
- Environment-driven API base URL for easy switching between local and hosted services.

### Prerequisites
- Node.js 20+
- npm 10+

### Environment variables
1. Duplicate `.env.example` to `.env.local` (never commit local env files).
2. Adjust the API host if required:

```
VITE_API_BASE_URL=http://localhost:3000
```

### Getting started
```bash
npm install
npm run dev
```

### Production build
```bash
npm run build
npm run preview
```

### Linting
```bash
npm run lint
```

### Project structure
```
src/
	App.jsx              # Screen composition & layout shell
	App.css              # Screen-level styles
	index.css            # Global tokens/layout
	components/
		OrdersTable.jsx
		PaginationControls.jsx
		StatusBanner.jsx
	hooks/
		useOrders.js
	services/
		ordersApi.js
	config/
		constants.js
	utils/
		orderFormatters.js
```
