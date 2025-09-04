import axios from 'axios';

const API_URL = 'http://localhost:7010/api';

export const listPortfolio = () => axios.get(`${API_URL}/portfolio`);
export const getPortfolioById = (id) => axios.get(`${API_URL}/portfolio/${id}`);
export const createPortfolio = (formData) => axios.post(`${API_URL}/portfolio`, formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
  withCredentials: true,
});
export const updatePortfolio = (id, formData) => axios.put(`${API_URL}/portfolio/${id}`, formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
  withCredentials: true,
});
export const deletePortfolio = (id) => axios.delete(`${API_URL}/portfolio/${id}`, { withCredentials: true });
