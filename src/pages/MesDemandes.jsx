import { useEffect, useState } from 'react';
import { getDemandesByDemandeur } from '../api/demandes';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import './Materiels.css';

export default function MesDemandes() {
  const [demandes, setDemandes] = useState([]);
  const [erreur, setErreur] = useState('');

  const userId = Number(localStorage.getItem('userId'));

  useEffect(() => {
    getDemandesByDemandeur(userId).then(setDemandes).catch(() => setErreur('Erreur de chargement'));
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('fr-FR');
  };

  return (
    <Layout title="Mes demandes">
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Motif</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Commentaire</th>
            </tr>
          </thead>
          <tbody>
            {demandes.map((d) => (
              <tr key={d.id}>
                <td>{d.materiel?.marque} {d.materiel?.modele}</td>
                <td>{d.motif || '-'}</td>
                <td>{formatDate(d.dateDemande)}</td>
                <td><Badge value={d.statut} /></td>
                <td>{d.commentaireRefus || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {demandes.length === 0 && <p className="table-empty">Vous n'avez fait aucune demande</p>}
      </div>
    </Layout>
  );
}