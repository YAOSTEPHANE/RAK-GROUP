export default function Loading() {
  return (
    <div className="container status-page" aria-busy="true" aria-label="Chargement">
      <div className="loading-lockup">
        <span className="loading-ring" />
        <p className="muted">Chargement de la Maison Rak Group…</p>
      </div>
    </div>
  );
}
