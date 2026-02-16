import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const getClients = () => axios.get(`${API_URL}/clients`);
export const getAssets = () => axios.get(`${API_URL}/assets`);
export const createAsset = (asset) => axios.post(`${API_URL}/assets`, asset);
export const getTickets = () => axios.get(`${API_URL}/tickets`);
export const createTicket = (ticket) => axios.post(`${API_URL}/tickets`, ticket);
export const getBilling = () => axios.get(`${API_URL}/billing`);
