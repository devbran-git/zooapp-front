import api from "./api";

import { AnimalFormData } from "@/schemas/animalSchema";
import { Animal, AnimalFilters } from "@/types";

export const animalsService = {
  getAll: async (filters?: AnimalFilters): Promise<Animal[]> => {
    const params = new URLSearchParams();
    if (filters?.habitat) params.append("habitat", filters.habitat);
    if (filters?.species) params.append("species", filters.species);
    if (filters?.originCountry) params.append("originCountry", filters.originCountry);

    const queryString = params.toString();
    const url = queryString ? `/animals?${queryString}` : "/animals";
    const response = await api.get(url);
    return response.data;
  },

  getById: async (id: number): Promise<Animal> => {
    const response = await api.get(`/animals/${id}`);
    return response.data;
  },

  create: async (data: AnimalFormData): Promise<Animal> => {
    const response = await api.post("/animals", data);
    return response.data;
  },

  update: async (id: number, data: AnimalFormData): Promise<Animal> => {
    const response = await api.put(`/animals/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/animals/${id}`);
  },
};
