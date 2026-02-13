import axiosInstance from "@/utils/axiosInstance";
import { API } from "@/lib/endpoints";

export const getFinanceList = async () => {
  const res = await axiosInstance.post(API.FINANCE.GET_FINANCE_LIST);
  return res;
};

export const updateFinanceData = async (data) => {
  const res = await axiosInstance.post(API.FINANCE.UPDATE_FINANCE_DATA, data);
  return res;
};
