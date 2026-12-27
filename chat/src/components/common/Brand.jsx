export default function Brand({ light = false, compact = false }) {
  return (
    <div className={`brand ${light ? "brand-light" : ""}`} aria-label="Nexora Live Chat">
      <div className="brand-mark" aria-hidden="true">
        <span />
        <span />
      </div>
      {!compact && (
        <div className="brand-copy">
          <strong>NEXORA</strong>
          <small>LIVE CHAT</small>
        </div>
      )}
    </div>
  );
}
