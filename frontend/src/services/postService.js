import { apiRequest } from "./api";

export const getAllPosts = (page = 1, limit = 10) =>
  apiRequest(`/posts?page=${page}&limit=${limit}`);

export const createPost = (payload) =>
  apiRequest("/posts", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getUserPosts = (userId, page = 1, limit = 10) =>
  apiRequest(`/users/${userId}/posts?page=${page}&limit=${limit}`);
