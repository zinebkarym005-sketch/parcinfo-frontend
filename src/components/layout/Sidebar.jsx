import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Monitor,
  Repeat,
  Wrench,
  FolderCog,
  ScrollText,
  Users,
  LogOut,
  MonitorSmartphone,
  ClipboardList,
  Package,
  FileText,
  History,
  Star,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard, roles: ['ADMIN', 'GESTIONNAIRE', 'TECHNICIEN', 'BENEFICIAIRE'] },
  { to: '/materiels', label: 'Matériels', icon: Monitor, roles: ['ADMIN', 'GESTIONNAIRE'] },
  { to: '/affectations', label: 'Affectations', icon: Repeat, roles: ['ADMIN', 'GESTIONNAIRE'] },
  { to: '/demandes', label: 'Demandes', icon: ClipboardList, roles: ['ADMIN', 'GESTIONNAIRE'] },
  { to: '/maintenances', label: 'Maintenances', icon: Wrench, roles: ['ADMIN', 'GESTIONNAIRE'] },
  { to: '/referentiels', label: 'Référentiels', icon: FolderCog, roles: ['ADMIN', 'GESTIONNAIRE'] },
  { to: '/utilisateurs', label: 'Utilisateurs', icon: Users, roles: ['ADMIN'] },
  { to: '/journal', label: 'Journal', icon: ScrollText, roles: ['ADMIN', 'GESTIONNAIRE'] },

  // Pages specifiques BENEFICIAIRE
  { to: '/materiels-disponibles', label: 'Matériels disponibles', icon: Package, roles: ['BENEFICIAIRE'] },
  { to: '/mes-demandes', label: 'Mes demandes', icon: FileText, roles: ['BENEFICIAIRE'] },
  { to: '/mon-historique', label: 'Mon historique', icon: History, roles: ['BENEFICIAIRE'] },

  // Pages specifiques TECHNICIEN
  { to: '/mes-maintenances', label: 'Mes maintenances', icon: Wrench, roles: ['TECHNICIEN'] },
  { to: '/avis-recus', label: 'Avis reçus', icon: Star, roles: ['TECHNICIEN'] },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  const itemsVisibles = NAV_ITEMS.filter((item) => item.roles.includes(user?.role));

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <MonitorSmartphone size={20} />
        </div>
        <div>
          <strong>Parc Info</strong>
          <span>Gestion du parc</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {itemsVisibles.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-logout" onClick={logout}>
        <LogOut size={18} />
        <span>Déconnexion</span>
      </button>
    </aside>
  );
}