import api from './api';

export interface ReviewData { rating: number; comment: string; }

export const reviewService = {
  getCarReviews: (car_id: number) => api.get(`/reviews/cars/${car_id}/`),
  createReview: (car_id: number, data: ReviewData) => api.post(`/reviews/cars/${car_id}/create/`, data),
  updateReview: (review_id: number, data: Partial<ReviewData>) => api.patch(`/reviews/${review_id}/update/`, data),
  deleteReview: (review_id: number) => api.delete(`/reviews/${review_id}/delete/`),
};
