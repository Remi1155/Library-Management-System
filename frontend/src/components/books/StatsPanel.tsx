import "../../styles/StatsPanel.css"

interface StatsPanelProps {
  total: number;
  available: number;
  borrowed: number;
  late: number;
}

function StatsPanel({ total, available, borrowed, late }: StatsPanelProps) {
  return (
    <div className="stat-container">
      <h3 className="section-title">📊 Statistiques</h3>
      <div className="book-details">
        <span className="book-genre"><span className="book-label">Total: </span>{total}</span>
        <span className="book-genre"><span className="book-label">Disponibles: </span>{available}</span>
        <span className="book-genre"><span className="book-label">Empruntés: </span>{borrowed}</span>
        {late > 0 && <span className="book-genre"><span className="book-label">En retard: </span>{late}</span>}
      </div>
    </div>
  );
}

export default StatsPanel;
