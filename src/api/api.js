import axios from "axios";

const API_BASE = "http://94.74.86.174:8080/api";

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (username, password) =>
  api.post("/login", { username, password });

export const registerUser = (username, email, password) =>
  api.post("/register", { username, email, password });

// Checklist
export const getChecklists = () => api.get("/checklist");
export const createChecklist = (name) => api.post("/checklist", { name });
export const deleteChecklist = (id) => api.delete(`/checklist/${Number(id)}`);

// Checklist Items
export const getChecklistItems = (checklistId) =>
  api.get(`/checklist/${Number(checklistId)}/item`);
export const createChecklistItem = (checklistId, itemName) =>
  api.post(`/checklist/${Number(checklistId)}/item`, { itemName });
export const getChecklistItemById = (checklistId, id) =>
  api.get(`/checklist/${Number(checklistId)}/item/${Number(id)}`);
export const updateChecklistItemStatus = (checklistId, id) =>
  api.put(`/checklist/${Number(checklistId)}/item/${Number(id)}`);
export const renameChecklistItem = (checklistId, id, itemName) =>
  api.put(`/checklist/${Number(checklistId)}/item/rename/${Number(id)}`, { itemName });
export const deleteChecklistItem = (checklistId, id) =>
  api.delete(`/checklist/${Number(checklistId)}/item/${Number(id)}`);

export default api;
