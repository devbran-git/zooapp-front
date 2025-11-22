import { useContext } from "react";

import { CaresContext } from "@/contexts/CaresContext";

export const useCares = () => {
  const context = useContext(CaresContext);
  if (!context) {
    throw new Error("O hook useCares só pode ser usado se o componente estiver dentro do AnimalsProvider.");
  }
  return context;
};
