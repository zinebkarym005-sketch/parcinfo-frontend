import api from './axios';

export const getDashboard = async () => {
  const response = await api.get('/api/dashboard');
  return response.data;
};

export const getMouvements = async () => {
  const response = await api.get('/api/mouvements');
  return response.data;
};
