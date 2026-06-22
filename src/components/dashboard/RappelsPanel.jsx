import { ShieldAlert, Wrench } from 'lucide-react';
import './RappelsPanel.css';

export default function RappelsPanel({ materiels }) {
  const aujourdHui = new Date();
  const dans30Jours = new Date();
  dans30Jours.setDate(aujourdHui.getDate() + 30);

  const garantiesExpirantBientot = materiels.filter((m) => {
    if (!m.dateFinGarantie) return false;
    const dateFin = new Date(m.dateFinGarantie);
    return dateFin >= aujourdHui && dateFin <= dans30Jours;
  });

  const enMaintenance = materiels.filter((m) => m.statut === 'EN_MAINTENANCE');

  return (
    <div className="rappels-list">
      {garantiesExpirantBientot.length > 0 && (
        <div className="rappel-card rappel-warning">
          <ShieldAlert size={20} />
          <div>
            <strong>{garantiesExpirantBientot.length} garantie(s) expirant bientôt</strong>
            <span>Dans les 30 prochains jours</span>
          </div>
        </div>
      )}

      {enMaintenance.length > 0 && (
        <div className="rappel-card rappel-info">
          <Wrench size={20} />
          <div>
            <strong>{enMaintenance.length} matériel(s) en maintenance</strong>
            <span>Nécessitent un suivi</span>
          </div>
        </div>
      )}

      {garantiesExpirantBientot.length === 0 && enMaintenance.length === 0 && (
        <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '1rem 0', fontSize: '0.85rem' }}>
          Aucun rappel pour le moment
        </p>
      )}
    </div>
  );
}