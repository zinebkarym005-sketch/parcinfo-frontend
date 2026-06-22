import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { getDemandes, validerDemande, refuserDemande } from '../api/demandes';
import Layout from '../components/layout/Layout';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import './Materiels.css';

export default function Demandes() {
  const [demandes, setDemandes] = useState([]);
  const [erreur, setErreur] = useState('');
  const [demandeARefuser, setDemandeARefuser] = useState(null);
  const [commentaireRefus, setCommentaireRefus] = useState('');

  const charger = () => {
    getDemandes().then(setDemandes).catch(() => setErreur('Erreur de chargement'));
  };

  useEffect(() => {
    charger();
  }, []);

  const handleValider = async (demande) => {
    const traiteParId = Number(localStorage.getItem('userId'));
    try {
      await validerDemande(demande.id, { traiteParId, salleId: null, serviceId: null });
      charger();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors de la validation');
    }
  };

  const ouvrirRefus = (demande) => {
    setDemandeARefuser(demande);
    setCommentaireRefus('');
  };

  const handleRefuser = async (e) => {
    e.preventDefault();
    const traiteParId = Number(localStorage.getItem('userId'));
    try {
      await refuserDemande(demandeARefuser.id, { traiteParId, commentaireRefus });
      setDemandeARefuser(null);
      charger();
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur lors du refus');
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  };

  return (
    <Layout title="Demandes de matériel">
      {erreur && <div className="form-error">{erreur}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Matériel</th>
              <th>Demandeur</th>
              <th>Motif</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {demandes.map((d) => (
              <tr key={d.id}>
                <td>
                  <strong>{d.materiel?.marque} {d.materiel?.modele}</strong>
                  <span className="table-subtext">{d.materiel?.codeInventaire}</span>
                </td>
                <td>{d.demandeur?.nom} {d.demandeur?.prenom}</td>
                <td>{d.motif || '-'}</td>
                <td>{formatDate(d.dateDemande)}</td>
                <td><Badge value={d.statut} /></td>
                <td>
                  {d.statut === 'EN_ATTENTE' && (
                    <>
                      <button className="icon-btn" onClick={() => handleValider(d)} title="Valider">
                        <Check size={16} color="var(--color-success)" />
                      </button>
                      <button className="icon-btn icon-btn-danger" onClick={() => ouvrirRefus(d)} title="Refuser">
                        <X size={16} />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {demandes.length === 0 && <p className="table-empty">Aucune demande</p>}
      </div>

      {demandeARefuser && (
        <Modal title="Refuser la demande" onClose={() => setDemandeARefuser(null)}>
          <form onSubmit={handleRefuser}>
            <div className="form-group">
              <label>Motif du refus</label>
              <textarea
                value={commentaireRefus}
                onChange={(e) => setCommentaireRefus(e.target.value)}
                rows={3}
                placeholder="Expliquez pourquoi cette demande est refusée..."
                required
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setDemandeARefuser(null)}>Annuler</button>
              <button type="submit" className="btn btn-primary">Confirmer le refus</button>
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  );
}