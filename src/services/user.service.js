import { API } from "@/lib/endpoints";
import axiosInstance from "@/utils/axiosInstance";

export const getUserList = async (params) => {
  const res = await axiosInstance.get(API.USER.GET_USER_LIST, { params });
  return res;
};

export const getUserDetails = async (id) => {
  const res = await axiosInstance.get(`${API.USER.GET_USER_DETAILS}/${id}`);
  return res;
};
