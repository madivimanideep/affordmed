import axios from 'axios';
const BASE = process.env.REACT_APP_API || 'http://localhost:5000/api';
export const createShort = payload => axios.post(`${BASE}/create`, payload).then(r=>r.data);
export const getStats = () => axios.get(`${BASE}/stats`).then(r=>r.data);

