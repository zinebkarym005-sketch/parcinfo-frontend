import { useEffect, useState, useRef } from 'react';
import { Bell, Check } from 'lucide-react';
import { getNotifications, getCompteurNonLues, marquerCommeLue, marquerToutesCommeLues } from '../../api/notifications';
import './NotificationBell.css';

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [compteur, setCompteur] = useState(0);
  const ref = useRef(null);

  const userId = localStorage.getItem('userId');

  const charger = () => {
    if (!userId) return;
    getNotifications(userId).then(setNotifications).catch(() => {});
    getCompteurNonLues(userId).then((data) => setCompteur(data.nonLues)).catch(() => {});
  };

  useEffect(() => {
    charger();
    const interval = setInterval(charger, 30000); // rafraîchit toutes les 30s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarquerLue = async (id) => {
    await marquerCommeLue(id);
    charger();
  };

  const handleToutLire = async () => {
    await marquerToutesCommeLues(userId);
    charger();
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  };

  return (
    <div className="notif-wrapper" ref={ref}>
      <button className="app-header-bell" onClick={() => setOpen(!open)}>
        <Bell size={20} />
        {compteur > 0 && <span className="notif-badge">{compteur}</span>}
      </button>

      {open && (
        <div className="notif-panel">
          <div className="notif-panel-header">
            <strong>Notifications</strong>
            {compteur > 0 && (
              <button onClick={handleToutLire} className="notif-tout-lire">
                Tout marquer comme lu
              </button>
            )}
          </div>

          <div className="notif-list">
            {notifications.length === 0 && (
              <p className="notif-empty">Aucune notification</p>
            )}
            {notifications.map((n) => (
              <div key={n.id} className={'notif-item' + (n.lue ? '' : ' notif-item-unread')}>
                <div className="notif-item-content">
                  <p>{n.message}</p>
                  <span>{formatDate(n.dateCreation)}</span>
                </div>
                {!n.lue && (
                  <button className="notif-check" onClick={() => handleMarquerLue(n.id)} title="Marquer comme lu">
                    <Check size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}