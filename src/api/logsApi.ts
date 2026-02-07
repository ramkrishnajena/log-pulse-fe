import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export async function searchLogs(params: any) {
  const res = await api.get("/logs/search", { params });
  return res.data.data;
}
