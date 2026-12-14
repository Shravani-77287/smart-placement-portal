// src/services/authService.js
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || "https://your-render-url.onrender.com";
// Register user
const register = async (userData) => {
  const response = await axios.post(BASE_URL + 'register', userData);
  
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(BASE_URL + 'login', userData);
  
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem('user');
};

export default {
  register,
  login,
  logout
};