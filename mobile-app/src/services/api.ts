import axios, { InternalAxiosRequestConfig } from 'axios';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Use your specific Wi-Fi IPv4 address here
const DEV_IP = '10.51.12.93'; 

const BASE_URL = Platform.OS === 'android' 
  ? `http://${DEV_IP}:5000/api` 
  : `http://localhost:5000/api`;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add the auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


export const fetchItems = async (type?: string, category?: string, search?: string) => {
  try {
    const params: any = {};
    if (type) params.type = type;
    if (category) params.category = category;
    if (search) params.search = search;
    
    const response = await api.get('/items', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching items:', error);
    throw error;
  }
};

export const fetchItemById = async (id: string) => {
  try {
    const response = await api.get(`/items/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching item details:', error);
    throw error;
  }
};

export const createItem = async (itemData: any) => {
  try {
    // We are sending JSON now, not FormData
    const response = await api.post('/items', itemData);
    return response.data;

  } catch (error) {
    console.error('Error creating item:', error);
    throw error;
  }
};

export const uploadImage = async (imageUri: string) => {
    try {
        const formData = new FormData();
        formData.append('image', {
            uri: imageUri,
            name: 'upload.jpg',
            type: 'image/jpeg',
        } as any);

        const response = await api.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.url;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
}

export const deleteItem = async (id: string) => {
    try {
        await api.delete(`/items/${id}`);
    } catch (error) {
        console.error('Error deleting item:', error);
        throw error;
    }
};

export const loginUser = async (credentials: any) => {
  try {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  } catch (error) {
    console.error('Error logging in:', error);
    throw error;
  }
};

export const registerUser = async (userData: any) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    console.error('Error registering:', error);
    throw error;
  }
};

export default api;
