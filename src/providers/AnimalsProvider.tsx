import { useState, useCallback, ReactNode } from "react";

import { AnimalsContext } from "@/contexts/AnimalsContext";
import { animalsService } from "@/services/animalsService";
import { AnimalFormData } from "@/schemas/animalSchema";
import { toast } from "sonner";

import { Animal, AnimalFilters, ApiError } from "@/types";

export const AnimalsProvider = ({ children }: { children: ReactNode }) => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<AnimalFilters>({});

  const fetchAnimals = useCallback(
    async (newFilters?: AnimalFilters) => {
      setLoading(true);
      try {
        const filtersToUse = newFilters ?? filters;
        const data = await animalsService.getAll(filtersToUse);
        setAnimals(data);
      } catch (error) {
        const apiError = error as ApiError;
        toast.error(apiError.message || "Erro ao buscar animais");
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  const getAnimalById = useCallback(async (id: number): Promise<Animal | null> => {
    setLoading(true);
    try {
      return await animalsService.getById(id);
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao buscar animal");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createAnimal = useCallback(async (data: AnimalFormData): Promise<Animal | null> => {
    setLoading(true);
    try {
      const newAnimal = await animalsService.create(data);
      setAnimals((prev) => [...prev, newAnimal]);
      toast.success("Animal cadastrado com sucesso!");
      return newAnimal;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao cadastrar animal");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateAnimal = useCallback(async (id: number, data: AnimalFormData): Promise<Animal | null> => {
    setLoading(true);
    try {
      const updatedAnimal = await animalsService.update(id, data);
      setAnimals((prev) => prev.map((a) => (a.id === id ? updatedAnimal : a)));
      toast.success("Animal atualizado com sucesso!");
      return updatedAnimal;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao atualizar animal");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteAnimal = useCallback(async (id: number): Promise<boolean> => {
    setLoading(true);
    try {
      await animalsService.delete(id);
      setAnimals((prev) => prev.filter((a) => a.id !== id));
      toast.success("Animal removido com sucesso!");
      return true;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao remover animal");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSetFilters = useCallback((newFilters: AnimalFilters) => {
    setFilters(newFilters);
  }, []);

  return (
    <AnimalsContext.Provider
      value={{
        animals,
        loading,
        filters,
        fetchAnimals,
        getAnimalById,
        createAnimal,
        updateAnimal,
        deleteAnimal,
        setFilters: handleSetFilters,
      }}
    >
      {children}
    </AnimalsContext.Provider>
  );
};
