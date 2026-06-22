import { useState } from 'react';
import { Star } from 'lucide-react';

export default function NoterForm({ onSubmit, onCancel }) {
  const [note, setNote] = useState(0);
  const [hoverNote, setHoverNote] = useState(0);
  const [commentaire, setCommentaire] = useState('');
  const [erreur, setErreur] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    if (note === 0) {
      setErreur('Veuillez sélectionner une note');
      return;
    }

    try {
      await onSubmit({ note, commentaire });
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'envoi de l'avis");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-group">
        <label>Votre note</label>
        <div style={{ display: 'flex', gap: '0.3rem' }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              type="button"
              style={{ background: 'none', border: 'none', padding: 0 }}
              onClick={() => setNote(i)}
              onMouseEnter={() => setHoverNote(i)}
              onMouseLeave={() => setHoverNote(0)}
            >
              <Star
                size={28}
                fill={i <= (hoverNote || note) ? '#f59e0b' : 'none'}
                color={i <= (hoverNote || note) ? '#f59e0b' : '#cbd5e1'}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Commentaire (optionnel)</label>
        <textarea
          value={commentaire}
          onChange={(e) => setCommentaire(e.target.value)}
          rows={3}
          placeholder="Votre expérience avec ce matériel..."
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Envoyer l'avis</button>
      </div>
    </form>
  );
}