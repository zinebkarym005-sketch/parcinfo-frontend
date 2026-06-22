import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Monitor, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { register } from '../api/auth';
import './Login.css';

export default function Register() {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', motDePasse: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setSucces('');
    setLoading(true);

    try {
      const message = await register(form);
      setSucces(message);
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setErreur(err.response?.data || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand">
        <div className="login-brand-icon">
          <Monitor size={28} />
        </div>
        <h1>ParcInfo</h1>
        <p>Gestion intelligente de votre parc informatique</p>
      </div>

      <div className="login-card">
        <h2>Créer un compte</h2>
        <p className="login-subtitle">Votre compte sera soumis à validation</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row" style={{ marginBottom: '1rem' }}>
            <div className="login-field" style={{ marginBottom: 0 }}>
              <User size={18} />
              <input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} required />
            </div>
            <div className="login-field" style={{ marginBottom: 0 }}>
              <User size={18} />
              <input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} required />
            </div>
          </div>

          <div className="login-field">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-field">
            <Lock size={18} />
            <input
              type={showPassword ? 'text' : 'password'}
              name="motDePasse"
              placeholder="Mot de passe"
              value={form.motDePasse}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="login-toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {erreur && <div className="login-erreur">{erreur}</div>}
          {succes && (
            <div style={{ background: 'var(--color-success-light)', color: 'var(--color-success)', padding: '0.6rem 0.9rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem' }}>
              {succes}
            </div>
          )}

          <button type="submit" className="login-submit" disabled={loading}>
            {loading ? 'Inscription...' : "→ S'inscrire"}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          Déjà un compte ? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Se connecter</Link>
        </p>
      </div>
    </div>
  );
}