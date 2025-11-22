import { createContext } from "react";

import { AnimalFormData } from "@/schemas/animalSchema";
import { Animal, AnimalFilters } from "@/types";

export interface AnimalsContextData {
  animals: Animal[];
  loading: boolean;
  filters: AnimalFilters;
  fetchAnimals: (filters?: AnimalFilters) => Promise<void>;
  getAnimalById: (id: number) => Promise<Animal | null>;
  createAnimal: (data: AnimalFormData) => Promise<Animal | null>;
  updateAnimal: (id: number, data: AnimalFormData) => Promise<Animal | null>;
  deleteAnimal: (id: number) => Promise<boolean>;
  setFilters: (filters: AnimalFilters) => void;
}

export const AnimalsContext = createContext<AnimalsContextData | undefined>(undefined);
