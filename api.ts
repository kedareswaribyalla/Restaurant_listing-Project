import axios from 'axios';
import { Restaurant } from './types';

// change baseURL if backend is not localhost
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchRestaurants = (q?: string, cuisine?: string) =>
  API.get<Restaurant[]>('/restaurants', { params: { q, cuisine } }).then(r => r.data);

export const addRestaurant = (payload: Restaurant) =>
  API.post<Restaurant>('/restaurants', payload).then(r => r.data);
