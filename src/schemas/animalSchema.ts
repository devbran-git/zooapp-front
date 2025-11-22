import { z } from "zod";

export const animalSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  description: z.string().min(1, "Descrição é obrigatória").max(500, "Descrição muito longa"),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida (use YYYY-MM-DD)"),
  species: z.string().min(1, "Espécie é obrigatória").max(100, "Espécie muito longa"),
  habitat: z.string().min(1, "Habitat é obrigatório").max(100, "Habitat muito longo"),
  originCountry: z.string().min(1, "País de origem é obrigatório").max(100, "País muito longo"),
});

export type AnimalFormData = z.infer<typeof animalSchema>;
