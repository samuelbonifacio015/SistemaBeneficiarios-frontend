import axios, { AxiosInstance } from 'axios';

//? Declaración de api con axios para llamar al puerto URL del Backend
const api: AxiosInstance = axios.create({
  baseURL: 'http://localhost:5002/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
