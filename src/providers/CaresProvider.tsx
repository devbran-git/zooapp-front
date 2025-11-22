import { useState, useCallback, ReactNode } from "react";
import { toast } from "sonner";

import { CaresContext } from "@/contexts/CaresContext";
import { caresService } from "@/services/caresService";
import { CareFormData } from "@/schemas/careSchema";

import { Care, ApiError } from "@/types";

export const CaresProvider = ({ children }: { children: ReactNode }) => {
  const [cares, setCares] = useState<Care[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCares = useCallback(async () => {
    setLoading(true);
    try {
      const data = await caresService.getAll();
      setCares(data);
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao buscar cuidados");
    } finally {
      setLoading(false);
    }
  }, []);

  const getCareById = useCallback(async (id: number): Promise<Care | null> => {
    setLoading(true);
    try {
      return await caresService.getById(id);
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao buscar cuidado");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCare = useCallback(async (data: CareFormData): Promise<Care | null> => {
    setLoading(true);
    try {
      const newCare = await caresService.create(data);
      setCares((prev) => [...prev, newCare]);
      toast.success("Cuidado cadastrado com sucesso!");
      return newCare;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao cadastrar cuidado");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCare = useCallback(async (id: number, data: CareFormData): Promise<Care | null> => {
    setLoading(true);
    try {
      const updatedCare = await caresService.update(id, data);
      setCares((prev) => prev.map((c) => (c.id === id ? updatedCare : c)));
      toast.success("Cuidado atualizado com sucesso!");
      return updatedCare;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao atualizar cuidado");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCare = useCallback(async (id: number): Promise<boolean> => {
    setLoading(true);
    try {
      await caresService.delete(id);
      setCares((prev) => prev.filter((c) => c.id !== id));
      toast.success("Cuidado removido com sucesso!");
      return true;
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError.message || "Erro ao remover cuidado");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <CaresContext.Provider
      value={{
        cares,
        loading,
        fetchCares,
        getCareById,
        createCare,
        updateCare,
        deleteCare,
      }}
    >
      {children}
    </CaresContext.Provider>
  );
};
