import axios from 'axios';

const USER_API_URL = 'https://dummyjson.com';

// Login user
export async function loginUser({ username, password }) {
  try {
    const response = await axios.post(`${USER_API_URL}/user/login`, {
      username,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
}

// Sign up user
export async function signUpUser({ firstName, lastName, email, password }) {
  try {
    const response = await axios.post(`${USER_API_URL}/users/add`, {
      firstName,
      lastName,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Sign Up failed');
  }
}

// Get all users
export async function allUsers() {
  try {
    const response = await axios.get(`${USER_API_URL}/users`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Fetching users failed');
  }
}

// Get a single user (by ID)
export async function singleUser(id) {
  try {
    const response = await axios.get(`${USER_API_URL}/user/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Fetching user failed');
  }
}
