import axios from "../utils/interceptor";
import { setToken } from "../utils/auth";

// const USER_API_URL = "https://dummyjson.com";

// Login user
export async function login({ email, password }) {
  try {
    const response = await axios.post(
      "http://localhost:8585/api/u1/auth/login",
      {
        email,
        password,
      },
      {
        headers: { "Content-Type": "application/json" },
        // withCredentials: true,
      }
    );
    

    const { ...user } = response.data;
    
    const token = user.token;
    setToken(token);
    // cookies.set("access_token", token, { expires: 7 });
    return { token, user };
  } catch (error) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
}

// Sign up user
export async function signup({ firstName, lastName, email, password }) {
  try {

    const response = await axios.post(`http://localhost:8585/api/u1/auth/signup`, {
      email,
      password,
      firstName,
      lastName,
    },{
      headers: { "Content-Type": "application/json" },
      // withCredentials: true,
    });

    // console.log(response);
    

    const user = response.data;
    console.log("user:", user);

    const token = user.token; 
    
    if (!token) {
      throw new Error("Token not received");
    }
    setToken(token);
    return { token, user };
  } catch (error) {
    console.error("Signup error:", error);
    throw new Error(error.response?.data?.message || "Sign Up failed");
  }
}



