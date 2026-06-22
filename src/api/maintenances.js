import api from './axios';

export const getMaintenances = async () => {
  const response = await api.get('/api/maintenances');
  return response.data;
};

export const declarerPanne = async (data) => {
  const response = await api.post('/api/maintenances/declarer', data);
  return response.data;
};

export const assignerTechnicien = async (id, technicienId) => {
  const response = await api.put(`/api/maintenances/${id}/assigner`, { technicienId });
  return response.data;
};

export const cloturerMaintenance = async (id, data) => {
  const response = await api.put(`/api/maintenances/${id}/cloturer`, data);
  return response.data;
};
