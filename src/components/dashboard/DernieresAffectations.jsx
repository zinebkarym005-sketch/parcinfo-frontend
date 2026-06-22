import './DernieresAffectations.css';

export default function DernieresAffectations({ affectations }) {
  const dernieresAffectations = [...affectations]
    .sort((a, b) => new Date(b.dateAffectation) - new Date(a.dateAffectation))
    .slice(0, 5);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('fr-FR');
  };

  const getInitiales = (nom, prenom) => {
    return ((prenom?.[0] || '') + (nom?.[0] || '')).toUpperCase();
  };

  return (
    <div className="derniere-affect-list">
      {dernieresAffectations.length === 0 && (
        <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '1.5rem 0' }}>
          Aucune affectation récente
        </p>
      )}

      {dernieresAffectations.map((a) => (
        <div key={a.id} className="derniere-affect-item">
          <div className="derniere-affect-avatar">
            {getInitiales(a.beneficiaire?.nom, a.beneficiaire?.prenom)}
          </div>
          <div className="derniere-affect-info">
            <strong>{a.beneficiaire?.nom} {a.beneficiaire?.prenom}</strong>
            <span>{a.materiel?.codeInventaire}</span>
          </div>
          <span className="derniere-affect-date">{formatDate(a.dateAffectation)}</span>
        </div>
      ))}
    </div>
  );
}