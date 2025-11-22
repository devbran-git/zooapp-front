import { z } from "zod";

export const careSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  description: z.string().min(1, "Descrição é obrigatória").max(500, "Descrição muito longa"),
  frequency: z.string().min(1, "Frequência é obrigatória").max(50, "Frequência muito longa"),
});

export type CareFormData = z.infer<typeof careSchema>;
