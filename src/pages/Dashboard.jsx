import { useEffect, useState } from 'react';
import { Monitor, CheckCircle2, Wrench, AlertTriangle, Star, Send, AlertCircle } from 'lucide-react';
import { getDashboard } from '../api/dashboard';
import { getMaintenances, declarerPanne } from '../api/maintenances';
import { getAffectations, getAffectationsByBeneficiaire } from '../api/affectations';
import { getMateriels } from '../api/materiels';
import { creerAvis } from '../api/avis';
import { creerDemande, getDemandesByDemandeur } from '../api/demandes';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import AvisPanel from '../components/dashboard/AvisPanel';
import CategorieDonut from '../components/dashboard/CategorieDonut';
import DernieresAffectations from '../components/dashboard/DernieresAffectations';
import RappelsPanel from '../components/dashboard/RappelsPanel';
import NoterForm from '../components/forms/NoterForm';
import DemandeForm from '../components/forms/DemandeForm';
import DeclarerPanneForm from '../components/forms/DeclarerPanneForm';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [affectations, setAffectations] = useState([]);
  const [maintenances, setMaintenances] = useState([]);
  const [tousLesMateriels, setTousLesMateriels] = useState([]);
  const [mesMaintenances, setMesMaintenances] = useState([]);
  const [mesAffectations, setMesAffectations] = useState([]);
  const [materielsDisponibles, setMaterielsDisponibles] = useState([]);
  const [mesDemandes, setMesDemandes] = useState([]);
  const [affectationANoter, setAffectationANoter] = useState(null);
  const [materielADemander, setMaterielADemander] = useState(null);
  const [showSignalerPanne, setShowSignalerPanne] = useState(false);
  const [erreur, setErreur] = useState('');

  const peutVoirStatsGlobales = user?.role === 'ADMIN' || user?.role === 'GESTIONNAIRE';
  const peutVoirAvis = user?.role === 'ADMIN' || user?.role === 'GESTIONNAIRE' || user?.role === 'TECHNICIEN';
  const estBeneficiaire = user?.role === 'BENEFICIAIRE';

  const userId = Number(localStorage.getItem('userId'));

  const chargerDonneesBeneficiaire = () => {
    getAffectationsByBeneficiaire(userId).then(setMesAffectations).catch(() => setErreur('Erreur de chargement'));
    getMateriels().then((data) => {
      setMaterielsDisponibles(data.filter((m) => m.statut === 'DISPONIBLE'));
    }).catch(() => {});
    getDemandesByDemandeur(userId).then(setMesDemandes).catch(() => {});
  };

  useEffect(() => {
    if (peutVoirStatsGlobales) {
      getDashboard().then(setStats).catch(() => setErreur('Impossible de charger les statistiques'));
      getAffectations().then(setAffectations).catch(() => {});
      getMaintenances().then(setMaintenances).catch(() => {});
      getMateriels().then(setTousLesMateriels).catch(() => {});
    } else if (estBeneficiaire) {
      chargerDonneesBeneficiaire();
    } else {
      getMaintenances()
        .then((data) => {
          const mesTaches = data.filter(
            (m) => m.technicien?.id === userId || m.statut !== 'CLOTUREE'
          );
          setMesMaintenances(mesTaches);
        })
        .catch(() => setErreur('Impossible de charger vos données'));
    }
  }, [peutVoirStatsGlobales, estBeneficiaire]);

  const handleNoter = async (data) => {
    await creerAvis({ affectationId: affectationANoter.id, ...data });
    setAffectationANoter(null);
    chargerDonneesBeneficiaire();
  };

  const handleDemander = async (data) => {
    await creerDemande({
      materielId: materielADemander.id,
      demandeurId: userId,
      motif: data.motif,
    });
    setMaterielADemander(null);
    chargerDonneesBeneficiaire();
  };

  const handleSignalerPanne = async (payload) => {
    await declarerPanne(payload);
    setShowSignalerPanne(false);
    chargerDonneesBeneficiaire();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('fr-FR');
  };

  // ---------- VUE BENEFICIAIRE ----------
  if (estBeneficiaire) {
    const affectationEnCours = mesAffectations.find((a) => a.statut === 'EN_COURS');
    const affectationsCloturees = mesAffectations.filter((a) => a.statut === 'CLOTUREE');

    return (
      <Layout title="Tableau de bord">
        <h2 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Bienvenue, {user?.email}</h2>

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

        <div className="dashboard-section">
          <div className="dashboard-section-header">
            <h3>Mon matériel actuel</h3>
            {affectationEnCours && (
              <button className="btn btn-secondary" onClick={() => setShowSignalerPanne(true)}>
                <AlertCircle size={16} /> Signaler une panne
              </button>
            )}
          </div>
          {affectationEnCours ? (
            <div className="mon-materiel-card">
              <div>
                <strong>{affectationEnCours.materiel?.marque} {affectationEnCours.materiel?.modele}</strong>
                <span className="table-subtext">{affectationEnCours.materiel?.codeInventaire}</span>
              </div>
              <Badge value={affectationEnCours.statut} />
            </div>
          ) : (
            <p className="table-empty">Aucun matériel affecté actuellement</p>
          )}
        </div>

        <div className="dashboard-section">
          <h3>Matériels disponibles</h3>
          <div className="table-card">
            <table>
              <thead>
                <tr><th>Matériel</th><th>Catégorie</th><th>État</th><th>Action</th></tr>
              </thead>
              <tbody>
                {materielsDisponibles.map((m) => (
                  <tr key={m.id}>
                    <td>{m.marque} {m.modele}</td>
                    <td>{m.categorie?.nom || '-'}</td>
                    <td><Badge value={m.etat} /></td>
                    <td>
                      <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => setMaterielADemander(m)}>
                        <Send size={14} style={{ marginRight: '0.3rem' }} /> Demander
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {materielsDisponibles.length === 0 && <p className="table-empty">Aucun matériel disponible actuellement</p>}
          </div>
        </div>

        {mesDemandes.length > 0 && (
          <div className="dashboard-section">
            <h3>Mes demandes</h3>
            <div className="table-card">
              <table>
                <thead><tr><th>Matériel</th><th>Date</th><th>Statut</th></tr></thead>
                <tbody>
                  {mesDemandes.map((d) => (
                    <tr key={d.id}>
                      <td>{d.materiel?.marque} {d.materiel?.modele}</td>
                      <td>{formatDate(d.dateDemande)}</td>
                      <td><Badge value={d.statut} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="dashboard-section">
          <h3>Historique de mes affectations</h3>
          <div className="table-card">
            <table>
              <thead><tr><th>Matériel</th><th>Date restitution</th><th>État retour</th><th>Avis</th></tr></thead>
              <tbody>
                {affectationsCloturees.map((a) => (
                  <tr key={a.id}>
                    <td>{a.materiel?.marque} {a.materiel?.modele}</td>
                    <td>{a.dateRestitution || '-'}</td>
                    <td><Badge value={a.etatRetour} /></td>
                    <td>
                      <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => setAffectationANoter(a)}>
                        <Star size={14} style={{ marginRight: '0.3rem' }} /> Noter
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {affectationsCloturees.length === 0 && <p className="table-empty">Aucun historique pour le moment</p>}
          </div>
        </div>

        {affectationANoter && (
          <Modal title="Noter ce matériel" onClose={() => setAffectationANoter(null)}>
            <NoterForm onSubmit={handleNoter} onCancel={() => setAffectationANoter(null)} />
          </Modal>
        )}
        {materielADemander && (
          <Modal title="Demander ce matériel" onClose={() => setMaterielADemander(null)}>
            <DemandeForm materiel={materielADemander} onSubmit={handleDemander} onCancel={() => setMaterielADemander(null)} />
          </Modal>
        )}
        {showSignalerPanne && (
          <Modal title="Signaler une panne" onClose={() => setShowSignalerPanne(false)}>
            <DeclarerPanneForm onSubmit={handleSignalerPanne} onCancel={() => setShowSignalerPanne(false)} />
          </Modal>
        )}
      </Layout>
    );
  }

  // ---------- VUE TECHNICIEN ----------
 // ---------- VUE TECHNICIEN ----------
if (!peutVoirStatsGlobales && peutVoirAvis) {
  const mesMaintenancesEnCours = mesMaintenances.filter(
    (m) => m.technicien?.id === userId && m.statut === 'EN_COURS'
  );
  const pannesNonAssignees = mesMaintenances.filter(
    (m) => !m.technicien && m.statut === 'DECLAREE'
  );

  return (
    <Layout title="Tableau de bord">
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <h2 style={{ marginBottom: '1.25rem', fontSize: '1.1rem' }}>Bienvenue, {user?.email}</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <div className="dashboard-card-icon icon-orange"><Wrench size={22} /></div>
          <div>
            <strong>{mesMaintenancesEnCours.length}</strong>
            <span>Mes maintenances en cours</span>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-icon icon-red"><AlertTriangle size={22} /></div>
          <div>
            <strong>{pannesNonAssignees.length}</strong>
            <span>Pannes non assignées</span>
          </div>
        </div>
      </div>
    </Layout>
  );
}

  // ---------- VUE ADMIN / GESTIONNAIRE (nouveau design enrichi) ----------
  const pannesRecentes = [...maintenances]
    .sort((a, b) => new Date(b.dateDeclaration) - new Date(a.dateDeclaration))
    .slice(0, 4);

  return (
    <Layout title="Tableau de bord">
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      {stats && (
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <div className="dashboard-card-icon icon-blue"><Monitor size={22} /></div>
            <div><strong>{stats.totalMateriels}</strong><span>Matériels</span></div>
          </div>
          <div className="dashboard-card">
            <div className="dashboard-card-icon icon-green"><CheckCircle2 size={22} /></div>
            <div><strong>{stats.materielsDisponibles}</strong><span>Disponibles</span></div>
          </div>
          <div className="dashboard-card">
            <div className="dashboard-card-icon icon-orange"><Wrench size={22} /></div>
            <div><strong>{stats.materielsEnMaintenance}</strong><span>En maintenance</span></div>
          </div>
          <div className="dashboard-card">
            <div className="dashboard-card-icon icon-red"><AlertTriangle size={22} /></div>
            <div><strong>{stats.pannesDeclarees + stats.pannesEnCours}</strong><span>Pannes actives</span></div>
          </div>
        </div>
      )}

      <div className="dashboard-row">
        <div className="dashboard-widget dashboard-widget-wide">
          <h3>Répartition des matériels par catégorie</h3>
          {stats && <CategorieDonut repartition={stats.repartitionParCategorie} total={stats.totalMateriels} />}
        </div>

        <div className="dashboard-widget">
          <h3>Dernières affectations</h3>
          <DernieresAffectations affectations={affectations} />
        </div>
      </div>

      <div className="dashboard-row">
        <div className="dashboard-widget dashboard-widget-wide">
          <h3>Pannes récentes</h3>
          <div className="table-card" style={{ boxShadow: 'none', border: 'none' }}>
            <table>
              <thead><tr><th>Matériel</th><th>Description</th><th>Date</th><th>Statut</th></tr></thead>
              <tbody>
                {pannesRecentes.map((p) => (
                  <tr key={p.id}>
                    <td>{p.materiel?.marque} {p.materiel?.modele}</td>
                    <td>{p.descriptionPanne}</td>
                    <td>{formatDate(p.dateDeclaration)}</td>
                    <td><Badge value={p.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {pannesRecentes.length === 0 && <p className="table-empty">Aucune panne récente</p>}
          </div>
        </div>

        <div className="dashboard-widget">
          <h3>Rappels</h3>
          <RappelsPanel materiels={tousLesMateriels} />
        </div>
      </div>

      <div className="dashboard-row">
        <div className="dashboard-widget" style={{ width: '100%' }}>
          <AvisPanel />
        </div>
      </div>
    </Layout>
  );
}