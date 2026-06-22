import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { getAffectationsByBeneficiaire } from '../api/affectations';
import { creerAvis } from '../api/avis';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import NoterForm from '../components/forms/NoterForm';
import './Materiels.css';

export default function MonHistorique() {
  const [affectations, setAffectations] = useState([]);
  const [affectationANoter, setAffectationANoter] = useState(null);
  const [erreur, setErreur] = useState('');

  const userId = Number(localStorage.getItem('userId'));

  const charger = () => {
    getAffectationsByBeneficiaire(userId)
      .then((data) => setAffectations(data.filter((a) => a.statut === 'CLOTUREE')))
      .catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleNoter = async (data) => {
    await creerAvis({ affectationId: affectationANoter.id, ...data });
    setAffectationANoter(null);
    charger();
  };

  return (
    <Layout title="Mon historique">
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Date affectation</th>
              <th>Date restitution</th>
              <th>État retour</th>
              <th>Avis</th>
            </tr>
          </thead>
          <tbody>
            {affectations.map((a) => (
              <tr key={a.id}>
                <td>{a.materiel?.marque} {a.materiel?.modele}</td>
                <td>{a.dateAffectation || '-'}</td>
                <td>{a.dateRestitution || '-'}</td>
                <td><Badge value={a.etatRetour} /></td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => setAffectationANoter(a)}>
                    <Star size={14} style={{ marginRight: '0.3rem' }} /> Noter
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {affectations.length === 0 && <p className="table-empty">Aucun historique pour le moment</p>}
      </div>

      {affectationANoter && (
        <Modal title="Noter ce matériel" onClose={() => setAffectationANoter(null)}>
          <NoterForm onSubmit={handleNoter} onCancel={() => setAffectationANoter(null)} />
        </Modal>
      )}
    </Layout>
  );
}