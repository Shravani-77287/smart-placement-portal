import axios from 'axios';

const BASE_URL =
  import.meta.env.VITE_API_URL || 'https://smart-placement-portal-gren.onrender.com';
const API_URL = `${BASE_URL}/api/quiz/`;

const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  return {
    headers: { Authorization: `Bearer ${user?.token}` },
  };
};

const getRandomQuestions = async () => {
  const response = await axios.get(API_URL + 'random', getAuthHeaders());
  return response.data;
};

export default {
  getRandomQuestions,
};