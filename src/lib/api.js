import axios from "axios";
import cookies from "js-cookie";
import { getCookie } from "./cookieUtils";

const USER_API_URL = "https://dummyjson.com";

// Login user
export async function login({ username, password }) {
  try {
    const response = await axios.post(
      "https://dummyjson.com/user/login",
      {
        username,
        password,
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    const { token,...user } = response.data;
    // const token = user.accessToken;
    // cookies.set("access_token", token, { expires: 7 });
    return { token, user };
  } catch (error) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
}

// Sign up user
export async function signup({ firstName, lastName, email, password }) {
  try {
    const response = await axios.post(`${USER_API_URL}/users/add`, {
      firstName,
      lastName,
      email,
      password,
    });

    const user = response.data;
    console.log(user);

    // const token = user.accessToken;

    if (!token) {
      throw new Error("Token not received");
    }

    // localStorage.setItem("token", token);

    return { token, user };
  } catch (error) {
    console.error("Signup error:", error);
    throw new Error(error.response?.data?.message || "Sign Up failed");
  }
}

// Get all users
export async function allUsers() {
  try {
    const response = await axios.get(`${USER_API_URL}/users`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Fetching users failed");
  }
}


// load user
export async function loadUser() {
  try {
    const token = cookies.get('access_token');
    
    
    if (!token) throw new Error('Token not found');

    const response = await axios.get('https://dummyjson.com/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const user = response.data;

    
    return { token, user };
  } catch (error) {
    console.error(error);  
    throw new Error('LoadUser Request failed');
  }
}

// logout
function logout() {
  localStorage.removeItem("token");

  // window.location.href = '/login';
}
