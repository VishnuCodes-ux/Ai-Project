import api from './axios';

export const registerUser = (data) => {
  return api.post('/users/register', data);
};

export const loginUser = (data) => {
  console.log('data', data);
  
  return api.post('/users/login', data);
};

export const getProfile = () => {
  return api.get('/users/profile');
};