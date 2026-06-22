import api from './axios';

export const getMateriels = async () => {
  const response = await api.get('/api/materiels');
  return response.data;
};

export const getMaterielById = async (id) => {
  const response = await api.get(`/api/materiels/${id}`);
  return response.data;
};

export const rechercheMateriels = async (params) => {
  const response = await api.get('/api/materiels/recherche', { params });
  return response.data;
};

export const creerMateriel = async (materiel) => {
  const response = await api.post('/api/materiels', materiel);
  return response.data;
};

export const modifierMateriel = async (id, materiel) => {
  const response = await api.put(`/api/materiels/${id}`, materiel);
  return response.data;
};

export const supprimerMateriel = async (id) => {
  await api.delete(`/api/materiels/${id}`);
};
