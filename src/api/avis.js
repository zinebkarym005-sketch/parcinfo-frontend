import api from './axios';

export const getAvis = async () => {
  const response = await api.get('/api/avis');
  return response.data;
};

export const getAvisParMateriel = async (materielId) => {
  const response = await api.get(`/api/avis/materiel/${materielId}`);
  return response.data;
};

export const getMoyenneParMateriel = async (materielId) => {
  const response = await api.get(`/api/avis/materiel/${materielId}/moyenne`);
  return response.data;
};

export const creerAvis = async (data) => {
  const response = await api.post('/api/avis', data);
  return response.data;
};