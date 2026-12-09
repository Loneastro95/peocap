import "../../../styles/ui/loader.css";

function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-spinner" />
      <span className="visually-hidden">Loading…</span>
    </div>
  );
}

export default Loader;
