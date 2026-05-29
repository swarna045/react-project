import "../styles/cards.css";

function StatCard({ title, value, color, icon }) {
  return (
    <div className="stat-card" style={{ borderTop: `4px solid ${color}` }}>
      
      <div className="icon" style={{ color }}>
        {icon}
      </div>

      <h1>{title}</h1>
      <h2 style={{ color }}>{value}</h2>

    </div>
  );
}

export default StatCard;