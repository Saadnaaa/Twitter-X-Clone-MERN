import { axiosInstance } from "./axios.js";

export const signup = (userData) => {
  axiosInstance.post("/auth/signup", userData);
};

export const login = (userData) => {
  axiosInstance.post("/auth/login", userData);
};

export const logout = (userData) => {
  axiosInstance.post("/auth/api", userData);
};

export const getCurrentUser = () => {
  axiosInstance.get("/auth/me");
};
