import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { getFournisseurs, creerFournisseur, supprimerFournisseur } from '../../api/referentiels';
import '../../pages/Materiels.css';

export default function FournisseursTab() {
  const [fournisseurs, setFournisseurs] = useState([]);
  const [nom, setNom] = useState('');
  const [contact, setContact] = useState('');
  const [telephone, setTelephone] = useState('');
  const [erreur, setErreur] = useState('');

  const charger = () => {
    getFournisseurs().then(setFournisseurs).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleAjouter = async (e) => {
    e.preventDefault();
    if (!nom.trim()) return;
    try {
      await creerFournisseur({ nom, contact, telephone });
      setNom('');
      setContact('');
      setTelephone('');
      charger();
    } catch {
      setErreur("Erreur lors de l'ajout");
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer ce fournisseur ?')) return;
    try {
      await supprimerFournisseur(id);
      charger();
    } catch {
      setErreur('Impossible de supprimer (fournisseur utilisé)');
    }
  };

  return (
    <div>
      <form className="ref-add-row" onSubmit={handleAjouter}>
        <input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} />
        <input placeholder="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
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
              <th>Contact</th>
              <th>Téléphone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fournisseurs.map((f) => (
              <tr key={f.id}>
                <td><strong>{f.nom}</strong></td>
                <td>{f.contact || '-'}</td>
                <td>{f.telephone || '-'}</td>
                <td>
                  <button className="icon-btn icon-btn-danger" onClick={() => handleSupprimer(f.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {fournisseurs.length === 0 && <p className="table-empty">Aucun fournisseur</p>}
      </div>
    </div>
  );
}