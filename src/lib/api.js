import axios from 'axios';

const API_URL = 'https://....';

export async function loginUser() {
  try {
    const response = await axios.post(`${API_URL}/login`);
    return response.data;  
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
}

export async function signUpUser() {
  try {
    const response = await axios.post(`${API_URL}/signup`);
    return response.data;  
  } catch (error) {
    throw new Error(error.response?.data?.message || 'SignUp failed');
  }
}
