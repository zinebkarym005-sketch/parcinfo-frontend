import { useEffect, useState } from 'react';
import { Plus, CheckCircle } from 'lucide-react';
import { getMaintenances, declarerPanne, cloturerMaintenance } from '../api/maintenances';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import DeclarerPanneForm from '../components/forms/DeclarerPanneForm';
import CloturerMaintenanceForm from '../components/forms/CloturerMaintenanceForm';
import './Materiels.css';

export default function Maintenances() {
  const [maintenances, setMaintenances] = useState([]);
  const [erreur, setErreur] = useState('');
  const [showDeclarerModal, setShowDeclarerModal] = useState(false);
  const [maintenanceACloturer, setMaintenanceACloturer] = useState(null);

  const charger = () => {
    getMaintenances().then(setMaintenances).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleDeclarer = async (payload) => {
    await declarerPanne(payload);
    setShowDeclarerModal(false);
    charger();
  };

  const handleCloturer = async (data) => {
    await cloturerMaintenance(maintenanceACloturer.id, data);
    setMaintenanceACloturer(null);
    charger();
  };

  return (
    <Layout title="Maintenances">
      <div className="page-toolbar">
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={() => setShowDeclarerModal(true)}>
          <Plus size={18} /> Déclarer une panne
        </button>
      </div>

      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Description</th>
              <th>Déclaré par</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {maintenances.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.materiel?.marque} {m.materiel?.modele}</strong>
                  <span className="table-subtext">{m.materiel?.codeInventaire}</span>
                </td>
                <td>{m.descriptionPanne}</td>
                <td>{m.declarePar?.nom} {m.declarePar?.prenom}</td>
                <td>{m.dateDeclaration || '-'}</td>
                <td><Badge value={m.statut} /></td>
                <td>
                  {m.statut !== 'CLOTUREE' && (
                    <button className="icon-btn" onClick={() => setMaintenanceACloturer(m)} title="Clôturer">
                      <CheckCircle size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {maintenances.length === 0 && (
          <p className="table-empty">Aucune maintenance trouvée</p>
        )}
      </div>

      {showDeclarerModal && (
        <Modal title="Déclarer une panne" onClose={() => setShowDeclarerModal(false)}>
          <DeclarerPanneForm onSubmit={handleDeclarer} onCancel={() => setShowDeclarerModal(false)} />
        </Modal>
      )}

      {maintenanceACloturer && (
        <Modal title="Clôturer la maintenance" onClose={() => setMaintenanceACloturer(null)}>
          <CloturerMaintenanceForm onSubmit={handleCloturer} onCancel={() => setMaintenanceACloturer(null)} />
        </Modal>
      )}
    </Layout>
  );
}