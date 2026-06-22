import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { getSalles, creerSalle, supprimerSalle, getServices } from '../../api/referentiels';
import '../../pages/Materiels.css';

export default function SallesTab() {
  const [salles, setSalles] = useState([]);
  const [services, setServices] = useState([]);
  const [nom, setNom] = useState('');
  const [localisation, setLocalisation] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [erreur, setErreur] = useState('');

  const charger = () => {
    getSalles().then(setSalles).catch(() => setErreur('Erreur de chargement'));
    getServices().then(setServices).catch(() => {});
  };

  useEffect(() => {
    charger();
  }, []);

  const handleAjouter = async (e) => {
    e.preventDefault();
    if (!nom.trim()) return;
    try {
      const payload = {
        nom,
        localisation,
        serviceDepartement: serviceId ? { id: Number(serviceId) } : null,
      };
      await creerSalle(payload);
      setNom('');
      setLocalisation('');
      setServiceId('');
      charger();
    } catch {
      setErreur("Erreur lors de l'ajout");
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer cette salle ?')) return;
    try {
      await supprimerSalle(id);
      charger();
    } catch {
      setErreur('Impossible de supprimer (salle utilisée)');
    }
  };

  return (
    <div>
      <form className="ref-add-row" onSubmit={handleAjouter}>
        <input placeholder="Nom de la salle" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input placeholder="Localisation" value={localisation} onChange={(e) => setLocalisation(e.target.value)} />
        <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
          <option value="">Service (optionnel)</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>{s.nom}</option>
          ))}
        </select>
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
              <th>Localisation</th>
              <th>Service</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {salles.map((s) => (
              <tr key={s.id}>
                <td><strong>{s.nom}</strong></td>
                <td>{s.localisation || '-'}</td>
                <td>{s.serviceDepartement?.nom || '-'}</td>
                <td>
                  <button className="icon-btn icon-btn-danger" onClick={() => handleSupprimer(s.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {salles.length === 0 && <p className="table-empty">Aucune salle</p>}
      </div>
    </div>
  );
}