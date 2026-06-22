import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { getAvis } from '../api/avis';
import Layout from '../components/layout/Layout';
import './Materiels.css';

export default function AvisRecus() {
  const [avis, setAvis] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    getAvis().then(setAvis).catch(() => setErreur('Erreur de chargement'));
  }, []);

  const renderEtoiles = (note) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        fill={i < note ? '#f59e0b' : 'none'}
        color={i < note ? '#f59e0b' : '#cbd5e1'}
        style={{ marginRight: '1px' }}
      />
    ));
  };

  return (
    <Layout title="Avis sur les matériels">
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Note</th>
              <th>Commentaire</th>
              <th>Bénéficiaire</th>
            </tr>
          </thead>
          <tbody>
            {avis.map((a) => (
              <tr key={a.id}>
                <td>{a.materiel?.marque} {a.materiel?.modele}</td>
                <td style={{ display: 'flex', alignItems: 'center' }}>{renderEtoiles(a.note)}</td>
                <td>{a.commentaire || '-'}</td>
                <td>{a.beneficiaire?.nom} {a.beneficiaire?.prenom}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {avis.length === 0 && <p className="table-empty">Aucun avis pour le moment</p>}
      </div>
    </Layout>
  );
}