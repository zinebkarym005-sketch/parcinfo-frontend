import api from './axios';

export const getNotifications = async (utilisateurId) => {
  const response = await api.get(`/api/notifications/utilisateur/${utilisateurId}`);
  return response.data;
};

export const getCompteurNonLues = async (utilisateurId) => {
  const response = await api.get(`/api/notifications/utilisateur/${utilisateurId}/compteur`);
  return response.data;
};

export const marquerCommeLue = async (notificationId) => {
  await api.put(`/api/notifications/${notificationId}/lue`);
};

export const marquerToutesCommeLues = async (utilisateurId) => {
  await api.put(`/api/notifications/utilisateur/${utilisateurId}/tout-lire`);
};