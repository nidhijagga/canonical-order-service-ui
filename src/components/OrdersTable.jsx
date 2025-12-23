import { countLineItems, formatCurrency, truncateHash } from '../utils/orderFormatters'

const OrdersTable = ({ orders, loading, hasError }) => (
  <table>
    <thead>
      <tr>
        <th>Order Name</th>
        <th>Customer Email</th>
        <th>Ship-to Hash</th>
        <th>Line Items</th>
        <th>Total</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {loading && (
        <tr>
          <td colSpan={6} className="empty-state">
            Loading orders...
          </td>
        </tr>
      )}

      {!loading && orders.length === 0 && !hasError && (
        <tr>
          <td colSpan={6} className="empty-state">
            No orders to display.
          </td>
        </tr>
      )}

      {!loading &&
        orders.map((order) => (
          <tr key={order._id || order.event_id}>
            <td>{order.order_name || 'Unnamed'}</td>
            <td>{order.customer_email || 'Unknown'}</td>
            <td>{truncateHash(order.ship_to_hash)}</td>
            <td>{countLineItems(order.lines)}</td>
            <td>{formatCurrency(order.total)}</td>
            <td>
              <span className="status-pill">{order.status || 'UNSET'}</span>
            </td>
          </tr>
        ))}
    </tbody>
  </table>
)

export default OrdersTable
