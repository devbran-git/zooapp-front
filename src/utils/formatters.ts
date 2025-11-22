import { format, parseISO, differenceInYears } from "date-fns";
import { ptBR } from "date-fns/locale";

export const formatDate = (date: string): string => {
  try {
    return format(parseISO(date), "dd/MM/yyyy", { locale: ptBR });
  } catch {
    return date;
  }
};

export const formatDateTime = (date: string): string => {
  try {
    return format(parseISO(date), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
  } catch {
    return date;
  }
};

export const calculateAge = (birthDate: string): number => {
  try {
    return differenceInYears(new Date(), parseISO(birthDate));
  } catch {
    return 0;
  }
};

export const formatAge = (birthDate: string): string => {
  const age = calculateAge(birthDate);
  return age === 1 ? "1 ano" : `${age} anos`;
};
