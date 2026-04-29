import api from './api';

export interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export const contactService = {
  submitMessage: (data: ContactData) => api.post('/contact/', data),
};
