import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.mis.mtninstitute.net/v1",
});

// Optional: response interceptor for unifying payload shape
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // You can surface API errors here
    return Promise.reject(err);
  }
);
