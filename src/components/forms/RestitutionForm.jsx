import { useState } from 'react';

const ETATS = ['NEUF', 'BON', 'USE', 'DEFECTUEUX'];

export default function RestitutionForm({ onSubmit, onCancel }) {
  const [erreur, setErreur] = useState('');
  const [form, setForm] = useState({
    etatRetour: 'BON',
    observations: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    try {
      await onSubmit(form);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la restitution');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-group">
        <label>État du matériel au retour</label>
        <select name="etatRetour" value={form.etatRetour} onChange={handleChange}>
          {ETATS.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
        {form.etatRetour === 'DEFECTUEUX' && (
          <p style={{ fontSize: '0.8rem', color: '#d97706', marginTop: '0.3rem' }}>
            Le matériel sera automatiquement envoyé en maintenance
          </p>
        )}
      </div>

      <div className="form-group">
        <label>Observations</label>
        <textarea
          name="observations"
          value={form.observations}
          onChange={handleChange}
          rows={3}
          placeholder="Notes sur l'état du matériel..."
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Confirmer la restitution</button>
      </div>
    </form>
  );
}