import api from './axios';

export const telechargerRapportMateriels = async () => {
  const response = await api.get('/api/rapports/materiels/pdf', {
    responseType: 'blob',
  });

  // Cree un lien de telechargement temporaire pour declencher le download
  const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'rapport_inventaire.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};