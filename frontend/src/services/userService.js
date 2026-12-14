import axios from 'axios';

const BASE_URL =
  import.meta.env.VITE_API_URL || 'https://smart-placement-portal-gren.onrender.com';
const API_URL = `${BASE_URL}/api/users/`;

const uploadResume = async (formData) => {
  const user = JSON.parse(localStorage.getItem('user'));

  const response = await axios.post(API_URL + 'resume', formData, {
    headers: {
      Authorization: `Bearer ${user?.token}`,
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export default {
  uploadResume,
};