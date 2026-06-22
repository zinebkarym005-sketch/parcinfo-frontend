import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { getMateriels } from '../api/materiels';
import { creerDemande } from '../api/demandes';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import DemandeForm from '../components/forms/DemandeForm';
import './Materiels.css';

export default function MaterielsDisponibles() {
  const [materiels, setMateriels] = useState([]);
  const [materielADemander, setMaterielADemander] = useState(null);
  const [erreur, setErreur] = useState('');

  const userId = Number(localStorage.getItem('userId'));

  const charger = () => {
    getMateriels()
      .then((data) => setMateriels(data.filter((m) => m.statut === 'DISPONIBLE')))
      .catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleDemander = async (data) => {
    await creerDemande({
      materielId: materielADemander.id,
      demandeurId: userId,
      motif: data.motif,
    });
    setMaterielADemander(null);
    charger();
  };

  return (
    <Layout title="Matériels disponibles">
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Catégorie</th>
              <th>État</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {materiels.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.marque} {m.modele}</strong>
                  <span className="table-subtext">{m.codeInventaire}</span>
                </td>
                <td>{m.categorie?.nom || '-'}</td>
                <td><Badge value={m.etat} /></td>
                <td>
                  <button className="btn btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }} onClick={() => setMaterielADemander(m)}>
                    <Send size={14} style={{ marginRight: '0.3rem' }} /> Demander
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {materiels.length === 0 && <p className="table-empty">Aucun matériel disponible actuellement</p>}
      </div>

      {materielADemander && (
        <Modal title="Demander ce matériel" onClose={() => setMaterielADemander(null)}>
          <DemandeForm materiel={materielADemander} onSubmit={handleDemander} onCancel={() => setMaterielADemander(null)} />
        </Modal>
      )}
    </Layout>
  );
}