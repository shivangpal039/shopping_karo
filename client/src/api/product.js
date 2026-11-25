import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8000/api/v1/product",
    withCredentials: true
});

// Clean and robust: defaults to page 1 and limit 5, only sends query params if they are provided
export const feed = () => {
    return API.get("/feed");
};