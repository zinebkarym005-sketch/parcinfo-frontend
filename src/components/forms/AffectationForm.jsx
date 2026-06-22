import { useState, useEffect } from 'react';
import { getMateriels } from '../../api/materiels';
import { getUtilisateurs } from '../../api/referentiels';

export default function AffectationForm({ onSubmit, onCancel }) {
  const [materiels, setMateriels] = useState([]);
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [erreur, setErreur] = useState('');
  const [form, setForm] = useState({
    materielId: '',
    beneficiaireId: '',
  });

  useEffect(() => {
    getMateriels().then((data) => {
      setMateriels(data.filter((m) => m.statut === 'DISPONIBLE'));
    }).catch(() => {});
    getUtilisateurs().then(setUtilisateurs).catch(() => {});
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
      beneficiaireId: Number(form.beneficiaireId),
      responsableId: Number(userId),
      serviceId: null,
      salleId: null,
      dateAffectation: new Date().toISOString().split('T')[0],
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'affectation");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="form-group">
        <label>Matériel à affecter</label>
        <select name="materielId" value={form.materielId} onChange={handleChange} required>
          <option value="">Sélectionner un matériel disponible...</option>
          {materiels.map((m) => (
            <option key={m.id} value={m.id}>
              {m.marque} {m.modele} ({m.codeInventaire})
            </option>
          ))}
        </select>
        {materiels.length === 0 && (
          <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.3rem' }}>
            Aucun matériel disponible actuellement
          </p>
        )}
      </div>

      <div className="form-group">
        <label>Bénéficiaire</label>
        <select name="beneficiaireId" value={form.beneficiaireId} onChange={handleChange} required>
          <option value="">Sélectionner un utilisateur...</option>
          {utilisateurs.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nom} {u.prenom} ({u.role?.nom})
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Annuler</button>
        <button type="submit" className="btn btn-primary">Affecter</button>
      </div>
    </form>
  );
}