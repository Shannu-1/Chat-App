export default function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className={`toast toast-${toast.type || "info"}`} role="status" aria-live="polite">
      <span>{toast.type === "error" ? "!" : "✓"}</span>
      {toast.message}
    </div>
  );
}
