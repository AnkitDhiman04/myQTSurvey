import axios from "axios";
import cookies from "js-cookie";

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
    cookies.set("access_token", token, { expires: 7 });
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

    console.log(response);
    

    const user = response.data;

    const token = user.token;

    // if (!token) {
    //   throw new Error("Token not received");
    // }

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
// export async function loadUser() {
//   try {
//     const token = cookies.get("access_token");

//     if (!token) throw new Error("Token not found");

//     const response = await axios.get(`https://dummyjson.com/auth/me`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       }
//     });

//     const user = response.data;
    

//     return { token, user };
//   } catch (error) {
//     console.error(error);
//     throw new Error("LoadUser Request failed");
//   }
// }

// logout
export function logout() {
  cookies.remove("access_token");
  
}