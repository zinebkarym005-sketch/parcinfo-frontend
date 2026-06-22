import api from './axios';

export const getDemandes = async () => {
  const response = await api.get('/api/demandes');
  return response.data;
};

export const getDemandesEnAttente = async () => {
  const response = await api.get('/api/demandes/en-attente');
  return response.data;
};

export const getDemandesByDemandeur = async (demandeurId) => {
  const response = await api.get(`/api/demandes/demandeur/${demandeurId}`);
  return response.data;
};

export const creerDemande = async (data) => {
  const response = await api.post('/api/demandes', data);
  return response.data;
};

export const validerDemande = async (id, data) => {
  const response = await api.put(`/api/demandes/${id}/valider`, data);
  return response.data;
};

export const refuserDemande = async (id, data) => {
  const response = await api.put(`/api/demandes/${id}/refuser`, data);
  return response.data;
};