import { api } from "./axios";

export const signupUser = async (userData) => {
  const res = await api.post("/auth/signup", userData);
  return res.data;
};

export const loginUser = async (userData) => {
  const res = await api.post("/auth/login", userData);
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};

export const getMe = async () => {
  try {
    const res = await api.get("/auth/me");

    return res.data;
  } catch (error) {
    if (error.response?.status === 401) {
      return null;
    }

    throw error;
  }
};
