import apiClient from './apiClient';

export const authService = {
  login: async (credentials) => {
    const data = await apiClient('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  register: (userData) => {
    return apiClient('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Optional: call backend logout endpoint
    return apiClient('/auth/logout', { method: 'POST' }).catch(() => {});
  },

  getMe: () => {
    return apiClient('/auth/me');
  },
};
