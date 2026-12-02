import { apiRequest } from "./api";

export const getAdminUsers = (page = 1, limit = 10) =>
  apiRequest(`/users?page=${page}&limit=${limit}`);

export const getAdminUserById = (id) => apiRequest(`/users/${id}`);

export const createAdminUser = (payload) =>
  apiRequest("/users", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateAdminUser = (id, payload) =>
  apiRequest(`/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const deleteAdminUser = (id) =>
  apiRequest(`/users/${id}`, {
    method: "DELETE",
  });

export const getAdminNotes = (page = 1, limit = 10) =>
  apiRequest(`/admin/notes?page=${page}&limit=${limit}`);

export const getAdminNoteById = (id) => apiRequest(`/admin/notes/${id}`);

export const updateAdminNote = (id, payload) =>
  apiRequest(`/admin/notes/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const deleteAdminNote = (id) =>
  apiRequest(`/admin/notes/${id}`, {
    method: "DELETE",
  });

export const getUsersGroupedByInterests = () =>
  apiRequest("/admin/users/interests");
