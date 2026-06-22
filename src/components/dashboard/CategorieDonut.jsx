import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './CategorieDonut.css';

const COULEURS = ['#2563eb', '#16a34a', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

export default function CategorieDonut({ repartition, total }) {
  const data = Object.entries(repartition || {}).map(([nom, valeur]) => ({
    name: nom,
    value: valeur,
  }));

  if (data.length === 0) {
    return <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '2rem 0' }}>Aucune donnée</p>;
  }

  return (
    <div className="donut-wrapper">
      <div className="donut-chart">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COULEURS[index % COULEURS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center">
          <strong>{total}</strong>
          <span>Matériels</span>
        </div>
      </div>

      <div className="donut-legend">
        {data.map((item, index) => {
          const pourcentage = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div key={item.name} className="donut-legend-item">
              <span className="donut-legend-dot" style={{ background: COULEURS[index % COULEURS.length] }} />
              <span className="donut-legend-name">{item.name}</span>
              <span className="donut-legend-pct">{pourcentage}%</span>
              <span className="donut-legend-value">{item.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}