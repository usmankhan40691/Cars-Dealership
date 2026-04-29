import api from './api';

export interface BookingData {
  car_id: number;
  booking_date: string;
  booking_time: string;
  notes?: string;
}

export const bookingService = {
  getBookings: () => api.get('/bookings/'),
  createBooking: (data: BookingData) => api.post('/bookings/create/', data),
  getBookingById: (id: number) => api.get(`/bookings/${id}/`),
  cancelBooking: (id: number) => api.delete(`/bookings/${id}/cancel/`),
};
