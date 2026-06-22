import { useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2, FileDown } from 'lucide-react';
import { getMateriels, creerMateriel, modifierMateriel, supprimerMateriel } from '../api/materiels';
import { telechargerRapportMateriels } from '../api/rapports';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import MaterielForm from '../components/forms/MaterielForm';
import './Materiels.css';

export default function Materiels() {
  const [materiels, setMateriels] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [materielEnEdition, setMaterielEnEdition] = useState(null);
  const [erreur, setErreur] = useState('');
  const [exportEnCours, setExportEnCours] = useState(false);

  const charger = () => {
    getMateriels().then(setMateriels).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const materielsFiltres = materiels.filter((m) => {
    const matchRecherche =
      m.codeInventaire.toLowerCase().includes(recherche.toLowerCase()) ||
      m.marque.toLowerCase().includes(recherche.toLowerCase()) ||
      m.modele.toLowerCase().includes(recherche.toLowerCase());
    const matchStatut = !filtreStatut || m.statut === filtreStatut;
    return matchRecherche && matchStatut;
  });

  const ouvrirAjout = () => {
    setMaterielEnEdition(null);
    setShowModal(true);
  };

  const ouvrirEdition = (materiel) => {
    setMaterielEnEdition(materiel);
    setShowModal(true);
  };

  const handleSubmit = async (payload) => {
    if (materielEnEdition) {
      await modifierMateriel(materielEnEdition.id, payload);
    } else {
      await creerMateriel(payload);
    }
    setShowModal(false);
    charger();
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer ce matériel ?')) return;
    try {
      await supprimerMateriel(id);
      charger();
    } catch {
      setErreur('Impossible de supprimer ce matériel');
    }
  };

  const handleExport = async () => {
    setExportEnCours(true);
    try {
      await telechargerRapportMateriels();
    } catch {
      setErreur('Erreur lors de la génération du rapport');
    } finally {
      setExportEnCours(false);
    }
  };

  return (
    <Layout title="Matériels">
      <div className="page-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Rechercher par nom ou code..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>

        <select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
          <option value="">Tous les statuts</option>
          <option value="DISPONIBLE">Disponible</option>
          <option value="AFFECTE">Affecté</option>
          <option value="EN_MAINTENANCE">En maintenance</option>
          <option value="HORS_SERVICE">Hors service</option>
        </select>

        <button className="btn btn-secondary" onClick={handleExport} disabled={exportEnCours}>
          <FileDown size={18} /> {exportEnCours ? 'Génération...' : 'Exporter PDF'}
        </button>

        <button className="btn btn-primary" onClick={ouvrirAjout}>
          <Plus size={18} /> Nouveau matériel
        </button>
      </div>

      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>N° série</th>
              <th>Catégorie</th>
              <th>État</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {materielsFiltres.map((m) => (
              <tr key={m.id}>
                <td>
                  <strong>{m.marque} {m.modele}</strong>
                  <span className="table-subtext">{m.codeInventaire}</span>
                </td>
                <td>{m.numeroSerie}</td>
                <td>{m.categorie?.nom || '-'}</td>
                <td><Badge value={m.etat} /></td>
                <td><Badge value={m.statut} /></td>
                <td>
                  <button className="icon-btn" onClick={() => ouvrirEdition(m)}>
                    <Pencil size={16} />
                  </button>
                  <button className="icon-btn icon-btn-danger" onClick={() => handleSupprimer(m.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {materielsFiltres.length === 0 && (
          <p className="table-empty">Aucun matériel trouvé</p>
        )}
      </div>

      {showModal && (
        <Modal
          title={materielEnEdition ? 'Modifier le matériel' : 'Nouveau matériel'}
          onClose={() => setShowModal(false)}
        >
          <MaterielForm
            initialData={materielEnEdition}
            onSubmit={handleSubmit}
            onCancel={() => setShowModal(false)}
          />
        </Modal>
      )}
    </Layout>
  );
}