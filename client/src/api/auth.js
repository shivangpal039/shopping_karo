import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/v1/auth",
  withCredentials: true,
});

export const registerUser = (data) => API.post("/register", data);

export const loginUser = (data) => API.post("/login", data);

<<<<<<< HEAD
export const getProfile = () => API.get("/profile");
=======
export const getProfile = () => API.get("/profile");
>>>>>>> 2fd0472cb1bc40a0fff3d4e47e9b9b90feafd6cf
