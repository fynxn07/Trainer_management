import api from './client';

export const authApi = {
  login: (username, password) =>
    api.post('/auth/login/', {
      username,
      password,
    }).then((response) => response.data),

  me: () =>
    api.get('/auth/me/').then((response) => response.data),

  logout: (refresh) =>
    api.post('/auth/logout/', { refresh }),
};