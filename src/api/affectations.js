import api from './axios';

export const getAffectations = async () => {
  const response = await api.get('/api/affectations');
  return response.data;
};

export const getAffectationsEnCours = async () => {
  const response = await api.get('/api/affectations/en-cours');
  return response.data;
};

export const getAffectationsByBeneficiaire = async (beneficiaireId) => {
  const response = await api.get(`/api/affectations/beneficiaire/${beneficiaireId}`);
  return response.data;
};

export const affecterMateriel = async (data) => {
  const response = await api.post('/api/affectations/affecter', data);
  return response.data;
};

export const restituerMateriel = async (id, data) => {
  const response = await api.put(`/api/affectations/${id}/restituer`, data);
  return response.data;
};