import { useState, useEffect } from 'react';
import { getCategories } from '../../api/referentiels';

const ETATS = ['NEUF', 'BON', 'USE', 'DEFECTUEUX'];

export default function MaterielForm({ onSubmit, onCancel, initialData }) {
  const [categories, setCategories] = useState([]);
  const [erreur, setErreur] = useState('');
  const [form, setForm] = useState({
    codeInventaire: initialData?.codeInventaire || '',
    marque: initialData?.marque || '',
    modele: initialData?.modele || '',
    numeroSerie: initialData?.numeroSerie || '',
    dateAchat: initialData?.dateAchat || '',
    dateFinGarantie: initialData?.dateFinGarantie || '',
    categorieId: initialData?.categorie?.id || '',
    etat: initialData?.etat || 'NEUF',
    commentaire: initialData?.commentaire || '',
  });

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    if (!form.categorieId) {
      setErreur('Veuillez sélectionner une catégorie');
      return;
    }

    const payload = {
      codeInventaire: form.codeInventaire,
      marque: form.marque,
      modele: form.modele,
      numeroSerie: form.numeroSerie,
      dateAchat: form.dateAchat || null,
      dateFinGarantie: form.dateFinGarantie || null,
      categorie: { id: Number(form.categorieId) },
      etat: form.etat,
      commentaire: form.commentaire,
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-row">
        <div className="form-group">
          <label>Code inventaire</label>
          <input name="codeInventaire" value={form.codeInventaire} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Numéro de série</label>
          <input name="numeroSerie" value={form.numeroSerie} onChange={handleChange} required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Marque</label>
          <input name="marque" value={form.marque} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Modèle</label>
          <input name="modele" value={form.modele} onChange={handleChange} required />
        </div>
      </div>

      <div className="form-group">
        <label>Catégorie</label>
        <select name="categorieId" value={form.categorieId} onChange={handleChange} required>
          <option value="">Sélectionner...</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.nom}</option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Date d'achat</label>
          <input type="date" name="dateAchat" value={form.dateAchat} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Fin de garantie</label>
          <input type="date" name="dateFinGarantie" value={form.dateFinGarantie} onChange={handleChange} />
        </div>
      </div>

      <div className="form-group">
        <label>État</label>
        <select name="etat" value={form.etat} onChange={handleChange}>
          {ETATS.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Commentaire</label>
        <textarea name="commentaire" value={form.commentaire} onChange={handleChange} rows={2} />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Enregistrer</button>
      </div>
    </form>
  );
}