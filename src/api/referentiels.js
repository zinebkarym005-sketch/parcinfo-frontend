import api from './axios';

// Categories
export const getCategories = async () => {
  const response = await api.get('/api/categories');
  return response.data;
};
export const creerCategorie = async (data) => {
  const response = await api.post('/api/categories', data);
  return response.data;
};
export const supprimerCategorie = async (id) => {
  await api.delete(`/api/categories/${id}`);
};

// Fournisseurs
export const getFournisseurs = async () => {
  const response = await api.get('/api/fournisseurs');
  return response.data;
};
export const creerFournisseur = async (data) => {
  const response = await api.post('/api/fournisseurs', data);
  return response.data;
};
export const supprimerFournisseur = async (id) => {
  await api.delete(`/api/fournisseurs/${id}`);
};

// Services (departements)
export const getServices = async () => {
  const response = await api.get('/api/services');
  return response.data;
};
export const creerService = async (data) => {
  const response = await api.post('/api/services', data);
  return response.data;
};
export const supprimerService = async (id) => {
  await api.delete(`/api/services/${id}`);
};

// Salles
export const getSalles = async () => {
  const response = await api.get('/api/salles');
  return response.data;
};
export const creerSalle = async (data) => {
  const response = await api.post('/api/salles', data);
  return response.data;
};
export const supprimerSalle = async (id) => {
  await api.delete(`/api/salles/${id}`);
};

// Utilisateurs
export const getUtilisateurs = async () => {
  const response = await api.get('/api/utilisateurs');
  return response.data;
};
export const creerUtilisateur = async (data) => {
  const response = await api.post('/api/utilisateurs', data);
  return response.data;
};
export const activerDesactiverUtilisateur = async (id, actif) => {
  await api.patch(`/api/utilisateurs/${id}/activer`, { actif });
};
