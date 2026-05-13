function EnrichedSpinner({ wrapperStyle }) {
  return (
    <div className={`enriched-spinner-wrapper-style ${wrapperStyle ?? ''}`}>
      <div className="enriched-spinner"></div>
    </div>
  );
}

export default EnrichedSpinner;
