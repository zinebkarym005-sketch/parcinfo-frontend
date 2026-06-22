import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { getServices, creerService, supprimerService } from '../../api/referentiels';
import '../../pages/Materiels.css';

export default function ServicesTab() {
  const [services, setServices] = useState([]);
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [erreur, setErreur] = useState('');

  const charger = () => {
    getServices().then(setServices).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleAjouter = async (e) => {
    e.preventDefault();
    if (!nom.trim()) return;
    try {
      await creerService({ nom, description });
      setNom('');
      setDescription('');
      charger();
    } catch {
      setErreur("Erreur lors de l'ajout");
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer ce service ?')) return;
    try {
      await supprimerService(id);
      charger();
    } catch {
      setErreur('Impossible de supprimer (service utilisé)');
    }
  };

  return (
    <div>
      <form className="ref-add-row" onSubmit={handleAjouter}>
        <input placeholder="Nom du service" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type="submit" className="btn btn-primary">
          <Plus size={18} /> Ajouter
        </button>
      </form>

      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s) => (
              <tr key={s.id}>
                <td><strong>{s.nom}</strong></td>
                <td>{s.description || '-'}</td>
                <td>
                  <button className="icon-btn icon-btn-danger" onClick={() => handleSupprimer(s.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {services.length === 0 && <p className="table-empty">Aucun service</p>}
      </div>
    </div>
  );
}