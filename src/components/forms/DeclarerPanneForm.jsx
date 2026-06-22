import { useState, useEffect } from 'react';
import { getMateriels } from '../../api/materiels';

export default function DeclarerPanneForm({ onSubmit, onCancel }) {
  const [materiels, setMateriels] = useState([]);
  const [erreur, setErreur] = useState('');
  const [form, setForm] = useState({
    materielId: '',
    descriptionPanne: '',
  });

  useEffect(() => {
    getMateriels().then((data) => {
      setMateriels(data.filter((m) => m.statut !== 'EN_MAINTENANCE' && m.statut !== 'HORS_SERVICE'));
    }).catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    const userId = localStorage.getItem('userId');

    const payload = {
      materielId: Number(form.materielId),
      declareParId: Number(userId),
      descriptionPanne: form.descriptionPanne,
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la déclaration');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-group">
        <label>Matériel concerné</label>
        <select name="materielId" value={form.materielId} onChange={handleChange} required>
          <option value="">Sélectionner un matériel...</option>
          {materiels.map((m) => (
            <option key={m.id} value={m.id}>
              {m.marque} {m.modele} ({m.codeInventaire})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Description de la panne</label>
        <textarea
          name="descriptionPanne"
          value={form.descriptionPanne}
          onChange={handleChange}
          rows={3}
          placeholder="Décrivez le problème rencontré..."
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Déclarer la panne</button>
      </div>
    </form>
  );
}