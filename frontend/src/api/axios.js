import axios from "axios";

export const axiosInstance = axios.create({
  basUrl: "http://localhost:5000/api",
  withCredentials: true,
});
