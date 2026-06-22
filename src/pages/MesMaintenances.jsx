import { useEffect, useState } from 'react';
import { CheckCircle, UserPlus } from 'lucide-react';
import { getMaintenances, cloturerMaintenance, assignerTechnicien } from '../api/maintenances';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import CloturerMaintenanceForm from '../components/forms/CloturerMaintenanceForm';
import './Materiels.css';

export default function MesMaintenances() {
  const [maintenances, setMaintenances] = useState([]);
  const [filtreStatut, setFiltreStatut] = useState('');
  const [maintenanceACloturer, setMaintenanceACloturer] = useState(null);
  const [erreur, setErreur] = useState('');

  const userId = Number(localStorage.getItem('userId'));

  const charger = () => {
    getMaintenances()
      .then((data) => {
        const mesTaches = data.filter(
          (m) => m.technicien?.id === userId || m.statut !== 'CLOTUREE'
        );
        setMaintenances(mesTaches);
      })
      .catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const maintenancesFiltrees = maintenances.filter(
    (m) => !filtreStatut || m.statut === filtreStatut
  );

  const handleCloturer = async (data) => {
    await cloturerMaintenance(maintenanceACloturer.id, data);
    setMaintenanceACloturer(null);
    charger();
  };

  const handlePrendreEnCharge = async (maintenance) => {
    try {
      await assignerTechnicien(maintenance.id, userId);
      charger();
    } catch {
      setErreur("Erreur lors de la prise en charge");
    }
  };

  return (
    <Layout title="Mes maintenances">
      <div className="page-toolbar">
        <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
          <option value="">Tous les statuts</option>
          <option value="DECLAREE">Déclarée</option>
          <option value="EN_COURS">En cours</option>
          <option value="CLOTUREE">Clôturée</option>
        </select>
      </div>

      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Description</th>
              <th>Technicien</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {maintenancesFiltrees.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.materiel?.marque} {m.materiel?.modele}</strong>
                  <span className="table-subtext">{m.materiel?.codeInventaire}</span>
                </td>
                <td>{m.descriptionPanne}</td>
                <td>{m.technicien ? `${m.technicien.nom} ${m.technicien.prenom}` : 'Non assigné'}</td>
                <td><Badge value={m.statut} /></td>
                <td>
                  {m.statut === 'DECLAREE' && !m.technicien && (
                    <button className="icon-btn" onClick={() => handlePrendreEnCharge(m)} title="Prendre en charge">
                      <UserPlus size={16} />
                    </button>
                  )}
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
        {maintenancesFiltrees.length === 0 && <p className="table-empty">Aucune maintenance pour ce statut</p>}
      </div>

      {maintenanceACloturer && (
        <Modal title="Clôturer la maintenance" onClose={() => setMaintenanceACloturer(null)}>
          <CloturerMaintenanceForm onSubmit={handleCloturer} onCancel={() => setMaintenanceACloturer(null)} />
        </Modal>
      )}
    </Layout>
  );
}