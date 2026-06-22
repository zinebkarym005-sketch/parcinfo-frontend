import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Materiels from './pages/Materiels';
import Affectations from './pages/Affectations';
import Maintenances from './pages/Maintenances';
import Referentiels from './pages/Referentiels';
import Utilisateurs from './pages/Utilisateurs';
import Journal from './pages/Journal';
import Demandes from './pages/Demandes';
import MaterielsDisponibles from './pages/MaterielsDisponibles';
import MesDemandes from './pages/MesDemandes';
import MonHistorique from './pages/MonHistorique';
import MesMaintenances from './pages/MesMaintenances';
import AvisRecus from './pages/AvisRecus';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/materiels" element={<ProtectedRoute><Materiels /></ProtectedRoute>} />
          <Route path="/affectations" element={<ProtectedRoute><Affectations /></ProtectedRoute>} />
          <Route path="/maintenances" element={<ProtectedRoute><Maintenances /></ProtectedRoute>} />
          <Route path="/referentiels" element={<ProtectedRoute><Referentiels /></ProtectedRoute>} />
          <Route path="/utilisateurs" element={<ProtectedRoute><Utilisateurs /></ProtectedRoute>} />
          <Route path="/journal" element={<ProtectedRoute><Journal /></ProtectedRoute>} />
          <Route path="/demandes" element={<ProtectedRoute><Demandes /></ProtectedRoute>} />
          <Route path="/materiels-disponibles" element={<ProtectedRoute><MaterielsDisponibles /></ProtectedRoute>} />
          <Route path="/mes-demandes" element={<ProtectedRoute><MesDemandes /></ProtectedRoute>} />
          <Route path="/mon-historique" element={<ProtectedRoute><MonHistorique /></ProtectedRoute>} />
          <Route path="/mes-maintenances" element={<ProtectedRoute><MesMaintenances /></ProtectedRoute>} />
          <Route path="/avis-recus" element={<ProtectedRoute><AvisRecus /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;