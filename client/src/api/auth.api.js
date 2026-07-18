import apiClient from "./axios";

export const signUp = async (payload) => {
  const response = await apiClient.post("/auth/signup", payload);
  return response.data;
};

export const signIn = async (payload) => {
  const response = await apiClient.post("/auth/signin", payload);
  return response.data;
};