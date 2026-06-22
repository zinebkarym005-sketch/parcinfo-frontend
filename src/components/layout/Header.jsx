import { useAuth } from '../../context/AuthContext';
import NotificationBell from './NotificationBell';
import './Header.css';

export default function Header({ title }) {
  const { user } = useAuth();

  const initiales = user?.email ? user.email.substring(0, 2).toUpperCase() : '??';

  // La cloche de notifications n'a de sens que pour les roles qui en recoivent reellement
  const afficherCloche = user?.role === 'TECHNICIEN' || user?.role === 'BENEFICIAIRE';

  return (
    <header className="app-header">
      <h1>{title}</h1>

      <div className="app-header-actions">
        {afficherCloche && <NotificationBell />}

        <div className="app-header-user">
          <div className="app-header-avatar">{initiales}</div>
          <div>
            <strong>{user?.email}</strong>
            <span>{user?.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}