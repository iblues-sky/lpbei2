import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me')
};

// User APIs
export const userAPI = {
  getProfile: (id) => api.get(`/users/${id}`),
  updateProfile: (data) => api.put('/users/profile', data),
  updateBankDetails: (data) => api.put('/users/bank-details', data)
};

// Event APIs
export const eventAPI = {
  createEvent: (data) => api.post('/events', data),
  getEvents: (params) => api.get('/events', { params }),
  getEventById: (id) => api.get(`/events/${id}`),
  getMyEvents: () => api.get('/events/my-events'),
  updateEvent: (id, data) => api.put(`/events/${id}`, data),
  deleteEvent: (id) => api.delete(`/events/${id}`)
};

// Service APIs
export const serviceAPI = {
  createService: (data) => api.post('/services', data),
  getServices: (params) => api.get('/services', { params }),
  getServiceById: (id) => api.get(`/services/${id}`),
  getMyServices: () => api.get('/services/my-services'),
  updateService: (id, data) => api.put(`/services/${id}`, data),
  deleteService: (id) => api.delete(`/services/${id}`)
};

// Booking APIs
export const bookingAPI = {
  createBooking: (data) => api.post('/bookings', data),
  getBooking: (id) => api.get(`/bookings/single/${id}`),
  getCreatorBookings: () => api.get('/bookings/creator'),
  getVendorBookings: () => api.get('/bookings/vendor'),
  acceptBooking: (id) => api.put(`/bookings/${id}/accept`),
  rejectBooking: (id, data) => api.put(`/bookings/${id}/reject`, data),
  completeBooking: (id) => api.put(`/bookings/${id}/complete`)
};

// Review APIs
export const reviewAPI = {
  createReview: (data) => api.post('/reviews', data),
  getReviewsForUser: (userId) => api.get(`/reviews/user/${userId}`),
  updateReview: (id, data) => api.put(`/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/reviews/${id}`)
};

// Message APIs
export const messageAPI = {
  sendMessage: (data) => api.post('/messages', data),
  getMessages: (recipientId) => api.get('/messages', { params: { recipientId } }),
  getConversations: () => api.get('/messages/conversations'),
  markAsRead: (messageId) => api.put(`/messages/${messageId}/read`)
};

export default api;
