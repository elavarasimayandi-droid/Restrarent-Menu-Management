import axios from "axios";
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
//const api = axios.create({ baseURL: "/api" });
const API = import.meta.env.VITE_API_URL;
axios.post(`${API}/api/auth/login`, { username, password })
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = error.config?.url?.startsWith("/auth");
    if (error.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;