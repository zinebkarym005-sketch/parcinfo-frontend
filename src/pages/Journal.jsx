import { useEffect, useState } from 'react';
import { getMouvements } from '../api/dashboard';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import './Materiels.css';

export default function Journal() {
  const [mouvements, setMouvements] = useState([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    getMouvements().then(setMouvements).catch(() => setErreur('Erreur de chargement'));
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    return d.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  };

  return (
    <Layout title="Journal d'activité">
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Action</th>
              <th>Matériel</th>
              <th>Description</th>
              <th>Par</th>
            </tr>
          </thead>
          <tbody>
            {mouvements.map((m) => (
              <tr key={m.id}>
                <td>{formatDate(m.dateAction)}</td>
                <td><Badge value={m.typeAction} /></td>
                <td>
                  {m.materiel ? `${m.materiel.marque} ${m.materiel.modele}` : '-'}
                </td>
                <td>{m.description}</td>
                <td>{m.utilisateur ? `${m.utilisateur.nom} ${m.utilisateur.prenom}` : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {mouvements.length === 0 && <p className="table-empty">Aucun mouvement enregistré</p>}
      </div>
    </Layout>
  );
}