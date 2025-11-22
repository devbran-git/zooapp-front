import { createContext } from "react";

import { CareFormData } from "@/schemas/careSchema";
import { Care } from "@/types";

export interface CaresContextData {
  cares: Care[];
  loading: boolean;
  fetchCares: () => Promise<void>;
  getCareById: (id: number) => Promise<Care | null>;
  createCare: (data: CareFormData) => Promise<Care | null>;
  updateCare: (id: number, data: CareFormData) => Promise<Care | null>;
  deleteCare: (id: number) => Promise<boolean>;
}

export const CaresContext = createContext<CaresContextData | undefined>(undefined);
