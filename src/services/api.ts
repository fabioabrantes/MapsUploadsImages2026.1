import axios from "axios";

const api = axios.create({
  baseURL: "http://10.3.133.68:3333",
});

export default api;
