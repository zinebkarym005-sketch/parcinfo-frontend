import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { getAvis } from '../../api/avis';
import './AvisPanel.css';

export default function AvisPanel() {
  const [avis, setAvis] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    getAvis().then(setAvis).catch(() => setErreur('Impossible de charger les avis'));
  }, []);

  const renderEtoiles = (note) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < note ? '#f59e0b' : 'none'}
        color={i < note ? '#f59e0b' : '#cbd5e1'}
      />
    ));
  };

  return (
    <div className="avis-panel">
      <h3>Avis sur les matériels</h3>

      {erreur && <p className="avis-erreur">{erreur}</p>}

      <div className="avis-list">
        {avis.length === 0 && !erreur && (
          <p className="avis-empty">Aucun avis pour le moment</p>
        )}

        {avis.map((a) => (
          <div key={a.id} className="avis-item">
            <div className="avis-item-top">
              <strong>{a.materiel?.marque} {a.materiel?.modele}</strong>
              <div className="avis-etoiles">{renderEtoiles(a.note)}</div>
            </div>
            {a.commentaire && <p className="avis-commentaire">{a.commentaire}</p>}
            <span className="avis-auteur">
              {a.beneficiaire?.nom} {a.beneficiaire?.prenom}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}