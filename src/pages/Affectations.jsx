import { useEffect, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { getAffectations, affecterMateriel, restituerMateriel } from '../api/affectations';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import AffectationForm from '../components/forms/AffectationForm';
import RestitutionForm from '../components/forms/RestitutionForm';
import './Materiels.css';

export default function Affectations() {
  const [affectations, setAffectations] = useState([]);
  const [erreur, setErreur] = useState('');
  const [showAffecterModal, setShowAffecterModal] = useState(false);
  const [affectationARestituer, setAffectationARestituer] = useState(null);

  const charger = () => {
    getAffectations().then(setAffectations).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleAffecter = async (payload) => {
    await affecterMateriel(payload);
    setShowAffecterModal(false);
    charger();
  };

  const handleRestituer = async (data) => {
    await restituerMateriel(affectationARestituer.id, data);
    setAffectationARestituer(null);
    charger();
  };

  return (
    <Layout title="Affectations">
      <div className="page-toolbar">
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={() => setShowAffecterModal(true)}>
          <Plus size={18} /> Affecter un matériel
        </button>
      </div>

      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Bénéficiaire</th>
              <th>Date affectation</th>
              <th>Date restitution</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {affectations.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong>{a.materiel?.marque} {a.materiel?.modele}</strong>
                  <span className="table-subtext">{a.materiel?.codeInventaire}</span>
                </td>
                <td>{a.beneficiaire?.nom} {a.beneficiaire?.prenom}</td>
                <td>{a.dateAffectation || '-'}</td>
                <td>{a.dateRestitution || '-'}</td>
                <td><Badge value={a.statut} /></td>
                <td>
                  {a.statut === 'EN_COURS' && (
                    <button className="icon-btn" onClick={() => setAffectationARestituer(a)} title="Restituer">
                      <RotateCcw size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {affectations.length === 0 && (
          <p className="table-empty">Aucune affectation trouvée</p>
        )}
      </div>

      {showAffecterModal && (
        <Modal title="Affecter un matériel" onClose={() => setShowAffecterModal(false)}>
          <AffectationForm onSubmit={handleAffecter} onCancel={() => setShowAffecterModal(false)} />
        </Modal>
      )}

      {affectationARestituer && (
        <Modal title="Restituer le matériel" onClose={() => setAffectationARestituer(null)}>
          <RestitutionForm onSubmit={handleRestituer} onCancel={() => setAffectationARestituer(null)} />
        </Modal>
      )}
    </Layout>
  );
}