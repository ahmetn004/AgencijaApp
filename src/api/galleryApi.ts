import axiosClient from "./axiosClient";



export const getGallery = async () => {
const res = await axiosClient.get('/Gallery');
return res.data;
};