// import axios from "axios";
// import { url } from "@/url/url";


// "use client"
// import axios from 'axios';
// import { base_url } from '@/constant/url';
// import { toast } from 'react-toastify';
// Create an instance of axios with default configuration

// these for creating base url like http://localhost:8585/api/u1/auth/
// const AxiosInstance = axios.create({
//   baseURL: base_url
// });

// Add a request interceptor

// Har request se pehle Axios automatically yeh check karega:
// Agar localStorage me accessToken hai, to usse request ke header me Authorization ke roop me bhej dega.
// Jaise: Authorization: Bearer <token>

// AxiosInstance.interceptors.request.use(
//   (config) => { 
//     const token =
//       typeof window !== "undefined" && localStorage.getItem("accessToken");
//     if (token) {
//       config.headers.Authorization =` Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );


// Jab bhi response aayega, Axios usse pehle check karega:
// Agar status 401 (unauthorized) hai:
// 1. localStorage.clear() → token delete kar diya jaayega
// 2. window.location.href = '/login' → user ko login page pe bhej diya jaayega
// 3. toast.error('Unauthorized') → user ko ek toast message dikhaya jaayega

// AxiosInstance.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     // Initialize useHistory for navigation
//     if (error.response.status === 401 || error.response.data?.status === 401) {
//      typeof window !== "undefined" && localStorage.clear();
//       window.location.href = '/login';
//       toast.error('UnaUnauthorized');
//     }
//     // Reject the promise with the error
//     return Promise.reject(error);
//   }
// );

// export { AxiosInstance }; 

import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8585', // Proxy ke hisab se backend base URL
  timeout: 5000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
        localStorage.clear();

      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

