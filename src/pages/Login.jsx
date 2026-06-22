import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Monitor, Mail, Lock, Eye, EyeOff, User, BarChart3, Printer, Server, Laptop, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setLoading(true);

    try {
      await login(email, motDePasse);
      navigate('/dashboard');
    } catch (err) {
      setErreur('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-brand">
        <div className="login-decor">
          <Laptop className="decor-icon decor-1" size={32} />
          <Printer className="decor-icon decor-2" size={30} />
          <Server className="decor-icon decor-3" size={34} />
          <Monitor className="decor-icon decor-4" size={28} />
          <Smartphone className="decor-icon decor-5" size={26} />
          <Server className="decor-icon decor-6" size={28} />
        </div>

        <div className="login-brand-header">
          <div className="login-brand-icon">
            <Monitor size={24} />
          </div>
          <div>
            <h1>ParcInfo</h1>
            <p className="login-brand-tagline">Gestion intelligente de votre parc</p>
          </div>
        </div>

        <div className="login-badge">
          <span className="login-badge-dot" />
          Plateforme de gestion v1.0
        </div>

        <h2 className="login-headline">
          Bienvenue sur<br />ParcInfo
        </h2>
        <p className="login-description">
          Gérez votre parc informatique facilement : matériels, affectations, maintenances et plus.
        </p>

        <div className="login-stats">
          <div>
            <strong>100%</strong>
            <span>Sécurisé</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Disponible</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Équipements</span>
          </div>
        </div>
      </div>

      <div className="login-card-wrap">
        <div className="login-card">
          <div className="login-icons-row">
            <span className="login-icon-circle icon-blue"><Monitor size={18} /></span>
            <span className="login-icon-circle icon-slate"><User size={18} /></span>
            <span className="login-icon-circle icon-emerald"><Mail size={18} /></span>
            <span className="login-icon-circle icon-violet"><BarChart3 size={18} /></span>
          </div>

          <h2>Se connecter</h2>
          <p className="login-subtitle">Entrez vos identifiants pour accéder</p>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <Mail size={18} />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <Lock size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Mot de passe"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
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

            <button type="submit" className="login-submit" disabled={loading}>
              {loading ? 'Connexion...' : '→ Se connecter'}
            </button>
          </form>

          <div className="login-divider"><span>ou</span></div>

          <div className="login-bottom-link">
            Pas de compte ? <Link to="/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Créer un compte</Link>
          </div>
        </div>
      </div>
    </div>
  );
}