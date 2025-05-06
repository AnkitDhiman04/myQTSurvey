"use client"
import axios from 'axios';
import { BACKEND_URL } from '@/url/url';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';

// these for creating base url like http://localhost:8585/api/u1/auth/
const AxiosInstance = axios.create({
  baseURL: BACKEND_URL
});



AxiosInstance.interceptors.request.use(
  (config) => { 
    const token = Cookies.get("token")
    // console.log("Set token:", Cookies.get('token'));
    if (token) {
      config.headers.Authorization =` Bearer ${token}`;
    }

    console.log('[Axios Request]', {
      url: config.url,
      method: config.method,
      headers: config.headers,
      token: token,
    });
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);




AxiosInstance.interceptors.response.use(
  (response) => {
    // Debug log
    console.log('[Axios Response]', {
      url: response.config.url,
      status: response.status,
      data: response.data,
    });

    return response;
  },
  (error) => {
    // Initialize useHistory for navigation
    if (error.response.status === 401 || error.response.data?.status === 401) {
     typeof window !== "undefined" && localStorage.clear();
      window.location.href = '/';
      toast.error('UnaUnauthorized');
    }
    // Reject the promise with the error
    return Promise.reject(error);
  }
);

export { AxiosInstance }; 

 