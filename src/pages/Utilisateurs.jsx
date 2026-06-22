import { useEffect, useState } from 'react';
import { Plus, Power, UserCheck } from 'lucide-react';
import { getUtilisateurs, creerUtilisateur, activerDesactiverUtilisateur } from '../api/referentiels';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import './Materiels.css';

const ROLES = [
  { id: 1, nom: 'ADMIN' },
  { id: 2, nom: 'GESTIONNAIRE' },
  { id: 3, nom: 'TECHNICIEN' },
  { id: 4, nom: 'BENEFICIAIRE' },
];

export default function Utilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [erreur, setErreur] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    nom: '', prenom: '', email: '', motDePasse: '', roleId: '4',
  });

  const charger = () => {
    getUtilisateurs().then(setUtilisateurs).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const enAttenteValidation = utilisateurs.filter((u) => !u.actif);
  const comptesActifs = utilisateurs.filter((u) => u.actif);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAjouter = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await creerUtilisateur({
        nom: form.nom,
        prenom: form.prenom,
        email: form.email,
        motDePasse: form.motDePasse,
        role: { id: Number(form.roleId) },
      });
      setForm({ nom: '', prenom: '', email: '', motDePasse: '', roleId: '4' });
      setShowModal(false);
      charger();
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de la création");
    }
  };

  const toggleActif = async (u) => {
    try {
      await activerDesactiverUtilisateur(u.id, !u.actif);
      charger();
    } catch {
      setErreur('Erreur lors de la mise à jour');
    }
  };

  return (
    <Layout title="Utilisateurs">
      <div className="page-toolbar">
        <div style={{ flex: 1 }} />
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Nouvel utilisateur
        </button>
      </div>

      {erreur && <div className="form-error">{erreur}</div>}

      {enAttenteValidation.length > 0 && (
        <div className="dashboard-section">
          <h3 style={{ color: 'var(--color-warning)' }}>
            Comptes en attente de validation ({enAttenteValidation.length})
          </h3>
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Email</th>
                  <th>Rôle</th>
                  <th>Date inscription</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {enAttenteValidation.map((u) => (
                  <tr key={u.id}>
                    <td><strong>{u.nom} {u.prenom}</strong></td>
                    <td>{u.email}</td>
                    <td><Badge value={u.role?.nom} /></td>
                    <td>{new Date(u.dateCreation).toLocaleDateString('fr-FR')}</td>
                    <td>
                      <button className="btn btn-primary" style={{ padding: '0.4rem 0.9rem', fontSize: '0.82rem' }} onClick={() => toggleActif(u)}>
                        <UserCheck size={14} style={{ marginRight: '0.3rem' }} /> Valider
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="dashboard-section">
        <h3>Comptes actifs</h3>
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {comptesActifs.map((u) => (
                <tr key={u.id}>
                  <td><strong>{u.nom} {u.prenom}</strong></td>
                  <td>{u.email}</td>
                  <td><Badge value={u.role?.nom} /></td>
                  <td>
                    <span style={{ color: 'var(--color-success)', fontWeight: 600, fontSize: '0.85rem' }}>Actif</span>
                  </td>
                  <td>
                    <button className="icon-btn" onClick={() => toggleActif(u)} title="Désactiver">
                      <Power size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {comptesActifs.length === 0 && <p className="table-empty">Aucun utilisateur actif</p>}
        </div>
      </div>

      {showModal && (
        <Modal title="Nouvel utilisateur" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAjouter}>
            <div className="form-row">
              <div className="form-group">
                <label>Nom</label>
                <input name="nom" value={form.nom} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Prénom</label>
                <input name="prenom" value={form.prenom} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Mot de passe</label>
              <input type="password" name="motDePasse" value={form.motDePasse} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Rôle</label>
              <select name="roleId" value={form.roleId} onChange={handleChange}>
                {ROLES.map((r) => (
                  <option key={r.id} value={r.id}>{r.nom}</option>
                ))}
              </select>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Annuler</button>
              <button type="submit" className="btn btn-primary">Créer</button>
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  );
}