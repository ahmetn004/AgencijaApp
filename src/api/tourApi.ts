import axiosClient from "./axiosClient";

export const getTours = async () => {
  const res = await axiosClient.get("/Tour");
  return res.data;
};

export const getTourById = async (id: number) => {
  const res = await axiosClient.get(`/Tour/${id}`);
  return res.data;
};
