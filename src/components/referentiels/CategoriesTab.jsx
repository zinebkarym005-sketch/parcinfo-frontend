import { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { getCategories, creerCategorie, supprimerCategorie } from '../../api/referentiels';
import '../../pages/Materiels.css';

export default function CategoriesTab() {
  const [categories, setCategories] = useState([]);
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [erreur, setErreur] = useState('');

  const charger = () => {
    getCategories().then(setCategories).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleAjouter = async (e) => {
    e.preventDefault();
    if (!nom.trim()) return;
    try {
      await creerCategorie({ nom, description });
      setNom('');
      setDescription('');
      charger();
    } catch {
      setErreur("Erreur lors de l'ajout");
    }
  };

  const handleSupprimer = async (id) => {
    if (!window.confirm('Supprimer cette catégorie ?')) return;
    try {
      await supprimerCategorie(id);
      charger();
    } catch {
      setErreur('Impossible de supprimer (catégorie utilisée par des matériels)');
    }
  };

  return (
    <div>
      <form className="ref-add-row" onSubmit={handleAjouter}>
        <input placeholder="Nom de la catégorie" value={nom} onChange={(e) => setNom(e.target.value)} />
        <input placeholder="Description (optionnel)" value={description} onChange={(e) => setDescription(e.target.value)} />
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
            {categories.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.nom}</strong></td>
                <td>{c.description || '-'}</td>
                <td>
                  <button className="icon-btn icon-btn-danger" onClick={() => handleSupprimer(c.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {categories.length === 0 && <p className="table-empty">Aucune catégorie</p>}
      </div>
    </div>
  );
}