import api from './api';

export const favoriteService = {
  getFavorites: () => api.get('/favorites/'),
  addFavorite: (car_id: number) => api.post('/favorites/add/', { car_id }),
  removeFavorite: (car_id: number) => api.delete(`/favorites/remove/${car_id}/`),
  checkFavorite: (car_id: number) => api.get(`/favorites/check/${car_id}/`),
};
