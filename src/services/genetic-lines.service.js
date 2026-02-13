import axiosInstance from "@/utils/axiosInstance";
import { API } from "@/lib/endpoints";

export const getGeneticLineList = async (params) => {
  const response = await axiosInstance.get(
    API.GENETIC_LINE.GET_GENETIC_LINE_LIST,
    { params },
  );
  return response;
};

export const createGeneticLine = async (data) => {
  const response = await axiosInstance.post(
    API.GENETIC_LINE.CREATE_GENETIC_LINE,
    data,
  );
  return response;
};

export const updateGeneticLine = async (data) => {
  const response = await axiosInstance.put(
    API.GENETIC_LINE.UPDATE_GENETIC_LINE,
    data,
  );
  return response;
};

export const deleteGeneticLine = async (id) => {
  const response = await axiosInstance.delete(
    `${API.GENETIC_LINE.DELETE_GENETIC_LINE}/${id}`,
  );
  return response;
};
