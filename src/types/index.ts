export interface Animal {
  id: number;
  name: string;
  description: string;
  birthDate: string;
  species: string;
  habitat: string;
  originCountry: string;
  createdAt: string;
  updatedAt: string;
}

export interface Care {
  id: number;
  name: string;
  description: string;
  frequency: string;
  createdAt: string;
  updatedAt: string;
}

export interface AnimalCare {
  animalId: number;
  careId: number;
  assignedAt: string;
}

export interface AnimalWithCares extends Animal {
  cares: Care[];
}

export interface CareWithAnimals extends Care {
  animals: Animal[];
}

export interface Statistics {
  totalAnimals: number;
  totalCares: number;
  animalsByHabitat: Record<string, number>;
  animalsBySpecies: Record<string, number>;
  animalsByCountry: Record<string, number>;
  mostFrequentCares: Array<{
    name: string;
    count: number;
    frequency: string;
  }>;
}

export interface AnimalFilters {
  habitat?: string;
  species?: string;
  originCountry?: string;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}
