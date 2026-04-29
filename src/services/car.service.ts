import api from './api';

export interface CarFilters {
  search?: string;
  category?: string;
  brand?: string;
  min_price?: number;
  max_price?: number;
  fuel_type?: string;
  transmission?: string;
  ordering?: string;
  page?: number;
}

export const carService = {
  getCars: (filters: CarFilters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val !== undefined && val !== '') params.append(key, String(val));
    });
    return api.get(`/cars/?${params.toString()}`);
  },
  getCarById: (id: number) => api.get(`/cars/${id}/`),
  getFeaturedCars: () => api.get('/cars/featured/'),
  getCategories: () => api.get('/cars/categories/'),
};
