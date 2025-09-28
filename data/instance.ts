import axios from "axios";

export const AxiosInstance = axios.create({
  baseURL: "https://vaagent-production.up.railway",
  headers: {
    "Content-Type": "application/json",
  },
});