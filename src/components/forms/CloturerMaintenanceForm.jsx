import { useState } from 'react';

const ETATS = ['NEUF', 'BON', 'USE', 'DEFECTUEUX'];

export default function CloturerMaintenanceForm({ onSubmit, onCancel }) {
  const [erreur, setErreur] = useState('');
  const [form, setForm] = useState({
    diagnostic: '',
    solution: '',
    etatFinal: 'BON',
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
      setErreur(err.response?.data?.message || 'Erreur lors de la clôture');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-group">
        <label>Diagnostic</label>
        <textarea
          name="diagnostic"
          value={form.diagnostic}
          onChange={handleChange}
          rows={2}
          placeholder="Cause identifiée du problème..."
          required
        />
      </div>

      <div className="form-group">
        <label>Solution apportée</label>
        <textarea
          name="solution"
          value={form.solution}
          onChange={handleChange}
          rows={2}
          placeholder="Réparation effectuée..."
          required
        />
      </div>

      <div className="form-group">
        <label>État final du matériel</label>
        <select name="etatFinal" value={form.etatFinal} onChange={handleChange}>
          {ETATS.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
        {form.etatFinal === 'DEFECTUEUX' && (
          <p style={{ fontSize: '0.8rem', color: '#dc2626', marginTop: '0.3rem' }}>
            Le matériel sera mis hors service définitivement
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Clôturer la maintenance</button>
      </div>
    </form>
  );
}