import './App.css'
import OrdersTable from './components/OrdersTable'
import PaginationControls from './components/PaginationControls'
import StatusBanner from './components/StatusBanner'
import { useOrders } from './hooks/useOrders'

function App() {
	const {
		orders,
		pagination,
		page,
		setPage,
		loading,
		error,
		summary,
		canGoPrev,
		canGoNext,
	} = useOrders()

	return (
		<div className="app-shell">
			<div className="orders-card">
				<header>
					<h1>Canonical Order Service</h1>
					<p>Live view of inbound platform orders.</p>
				</header>

				<section className="panel">
					<div className="panel__top">
						<div>
							<h2>Orders</h2>
							<p className="meta-summary">Page {pagination.page} of {pagination.totalPages}</p>
						</div>
						<span className="meta-summary">{summary}</span>
					</div>

					<StatusBanner message={error} />

					<div className="orders-table-wrapper">
						<OrdersTable orders={orders} loading={loading} hasError={Boolean(error)} />
					</div>

					<PaginationControls
						page={page}
						totalPages={pagination.totalPages}
						canGoPrev={canGoPrev}
						canGoNext={canGoNext}
						onPrev={() => setPage((prev) => Math.max(1, prev - 1))}
						onNext={() => setPage((prev) => (canGoNext ? prev + 1 : prev))}
						disabled={loading}
					/>
				</section>
			</div>
		</div>
	)
}

export default App
