import './Badge.css';

const VARIANTS = {
  DISPONIBLE: 'success',
  AFFECTE: 'info',
  EN_MAINTENANCE: 'warning',
  HORS_SERVICE: 'danger',
  EN_COURS: 'info',
  CLOTUREE: 'success',
  DECLAREE: 'warning',
  NEUF: 'success',
  BON: 'info',
  USE: 'warning',
  DEFECTUEUX: 'danger',
};

export default function Badge({ value }) {
  const variant = VARIANTS[value] || 'default';
  return <span className={`badge badge-${variant}`}>{value}</span>;
}
