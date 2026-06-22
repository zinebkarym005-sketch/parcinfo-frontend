import { useState } from 'react';

export default function DemandeForm({ materiel, onSubmit, onCancel }) {
  const [motif, setMotif] = useState('');
  const [erreur, setErreur] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    try {
      await onSubmit({ motif });
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la demande');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-group">
        <label>Matériel demandé</label>
        <p style={{ fontWeight: 600 }}>{materiel?.marque} {materiel?.modele}</p>
        <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          {materiel?.codeInventaire}
        </span>
      </div>

      <div className="form-group">
        <label>Motif de la demande</label>
        <textarea
          value={motif}
          onChange={(e) => setMotif(e.target.value)}
          rows={3}
          placeholder="Expliquez pourquoi vous avez besoin de ce matériel..."
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Envoyer la demande</button>
      </div>
    </form>
  );
}