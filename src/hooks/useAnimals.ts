import { useContext } from "react";

import { AnimalsContext } from "@/contexts/AnimalsContext";

export const useAnimals = () => {
  const context = useContext(AnimalsContext);
  if (!context) {
    throw new Error("O hook useAnimals só pode ser usado se o componente estiver dentro do AnimalsProvider.");
  }
  return context;
};
