import axios from "axios";

// TypeScript types
import type { NewCpu, CpuType, GetAllResponse } from "../types/types";

const getAll = async (baseUrl: string) => {
  const response = await axios.get<GetAllResponse>(baseUrl);
  return response.data;
};

const create = async (newObject: NewCpu) => {
  const response = await axios.post<CpuType>("/api/cpus", newObject);
  return response.data;
};

const update = async (id: number, newObject: NewCpu) => {
  const response = await axios.patch<CpuType>(`/api/cpus/${id}`, newObject);
  return response.data;
};

const remove = async (id: number) => {
  await axios.delete(`/api/cpus/${id}`);
  return;
};

export default { getAll, create, update, remove };
