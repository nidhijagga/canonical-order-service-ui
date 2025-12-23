const StatusBanner = ({ message }) => {
  if (!message) return null

  return (
    <div className="status-banner">
      <strong>Heads up:</strong> {message}
    </div>
  )
}

export default StatusBanner
