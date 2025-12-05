import axios from "axios";
import axiosClient from "./axiosClient";

const API_BASE = "/api";

// --- Gallery ---
export const getGallery = async () => {
  const res = await axios.get(`${API_BASE}/Gallery`);
  return res.data;
};

export const createGalleryImages = async (formData: FormData) => {
  // Log FormData content
  for (let pair of formData.entries()) {
    console.log("FormData key:", pair[0], "value:", pair[1]);
  }

  const res = await axiosClient.post(`/Gallery/create-many`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};


export const updateGalleryImage = async (formData: FormData) => {
  const res = await axios.put(`${API_BASE}/Gallery/update`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const deleteGalleryImages = async (ids: number[]) => {
  const res = await axios.post(`${API_BASE}/Gallery/delete-many`, { ids });
  return res.data;
};

// --- Tours ---
export const getTours = async () => {
  const res = await axios.get(`${API_BASE}/Tour`);
  return res.data;
};

export const createTour = async (formData: FormData) => {
  const res = await axios.post(`${API_BASE}/Tour`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateTour = async (id: number, formData: FormData) => {
  const res = await axios.put(`${API_BASE}/Tour/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const deleteTour = async (id: number) => {
  const res = await axios.delete(`${API_BASE}/Tour/${id}`);
  return res.data;
};
export const getBookings = async () => {
  const res = await axios.get(`${API_BASE}/Book`);
  return res.data;
};
// --- Bookings ---
export const verifyBooking = async (id: number) => {
  const payload = { BookId: id };
  console.log("API call payload:", payload);

  const res = await axios.post(`${API_BASE}/Book/verify`, payload);
  return res.data;
};


