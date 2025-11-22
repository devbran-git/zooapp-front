import api from "./api";

import { CareFormData } from "@/schemas/careSchema";
import { Care } from "@/types";

export const caresService = {
  getAll: async (): Promise<Care[]> => {
    const response = await api.get("/cares");
    return response.data;
  },

  getById: async (id: number): Promise<Care> => {
    const response = await api.get(`/cares/${id}`);
    return response.data;
  },

  create: async (data: CareFormData): Promise<Care> => {
    const response = await api.post("/cares", data);
    return response.data;
  },

  update: async (id: number, data: CareFormData): Promise<Care> => {
    const response = await api.put(`/cares/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/cares/${id}`);
  },
};
