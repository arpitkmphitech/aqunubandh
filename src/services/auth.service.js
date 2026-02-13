import { API } from "@/lib/endpoints";
import axiosInstance from "@/utils/axiosInstance";

export const login = async (data) => {
  const res = await axiosInstance.post(API.AUTH.LOGIN, data);
  return res;
};

export const forgotPassword = async (data) => {
  const res = await axiosInstance.post(API.AUTH.FORGOT_PASSWORD, data);
  return res;
};

export const resetPassword = async (data) => {
  const res = await axiosInstance.post(API.AUTH.RESET_PASSWORD, data);
  return res;
};

export const verifyOTP = async (data) => {
  const res = await axiosInstance.post(API.AUTH.VERIFY_OTP, data);
  return res;
};
