import { apiRequest } from "./api";

export const getMyNotes = (page = 1, limit = 10) =>
  apiRequest(`/notes?page=${page}&limit=${limit}`);

export const getNoteById = (id) => apiRequest(`/notes/${id}`);

export const createNote = (payload) =>
  apiRequest("/notes", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateNote = (id, payload) =>
  apiRequest(`/notes/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const deleteNote = (id) =>
  apiRequest(`/notes/${id}`, {
    method: "DELETE",
  });
