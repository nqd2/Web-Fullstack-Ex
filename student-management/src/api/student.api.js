import axios from 'axios';

// Lấy base URL từ biến môi trường
const API_URL = import.meta.env.BACKEND_URL;

const studentApi = {
  getAll: () => axios.get(API_URL),
  getById: (id) => axios.get(`${API_URL}/${id}`),
  create: (data) => axios.post(API_URL, data),
  update: (id, data) => axios.put(`${API_URL}/${id}`, data),
};

export default studentApi;
