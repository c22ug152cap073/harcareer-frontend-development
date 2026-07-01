import api from "./api";

// Register User
export const registerUser = async (userData) => {
  try {
    const response = await api.post("/api/user/", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get All Users
export const getUsers = async () => {
  try {
    const response = await api.get("/api/user/");
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get Single User
export const getUserById = async (id) => {
  try {
    const response = await api.get(`/api/user/${id}/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};