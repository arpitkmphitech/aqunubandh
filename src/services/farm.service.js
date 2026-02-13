import { API } from "@/lib/endpoints";
import axiosInstance from "@/utils/axiosInstance";

export const getFarmList = async (params) => {
  const res = await axiosInstance.get(API.FARM.GET_FARM_LIST, { params });
  return res;
};

export const getFarmDetails = async (id) => {
  const res = await axiosInstance.get(`${API.FARM.GET_FARM_DETAILS}/${id}`);
  return res;
};
