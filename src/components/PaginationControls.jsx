const PaginationControls = ({
  page,
  totalPages,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  disabled,
}) => (
  <div className="controls">
    <button type="button" onClick={onPrev} disabled={!canGoPrev || disabled}>
      Previous
    </button>
    <button type="button" onClick={onNext} disabled={!canGoNext || disabled}>
      Next
    </button>
    <span className="meta-summary">
      Page {page} of {totalPages}
    </span>
  </div>
)

export default PaginationControls
