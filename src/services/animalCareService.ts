import api from "./api";
import { Care, Animal } from "@/types";

export const animalCareService = {
  getAnimalCares: async (animalId: number): Promise<Care[]> => {
    const response = await api.get(`/animal-care/${animalId}/cares`);
    return response.data.cares; // <-- Ajuste importante
  },

  getCareAnimals: async (careId: number): Promise<Animal[]> => {
    const response = await api.get(`/animal-care/care/${careId}/animals`);
    return response.data.animals; // <-- Mesmo motivo
  },

  assignCare: async (animalId: number, careId: number): Promise<void> => {
    await api.post(`/animal-care/${animalId}/cares/${careId}`);
  },

  removeCare: async (animalId: number, careId: number): Promise<void> => {
    await api.delete(`/animal-care/${animalId}/cares/${careId}`);
  },
};
