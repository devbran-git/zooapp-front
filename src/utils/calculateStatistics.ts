import { Animal, Care, Statistics } from "@/types";

export function calculateStatistics(animals: Animal[], cares: Care[]): Statistics {
  const animalsByHabitat = animals.reduce((acc, animal) => {
    acc[animal.habitat] = (acc[animal.habitat] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const animalsBySpecies = animals.reduce((acc, animal) => {
    acc[animal.species] = (acc[animal.species] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const animalsByCountry = animals.reduce((acc, animal) => {
    acc[animal.originCountry] = (acc[animal.originCountry] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const careFrequency = cares.reduce((acc, care) => {
    const existing = acc.find((c) => c.name === care.name);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ name: care.name, count: 1, frequency: care.frequency });
    }
    return acc;
  }, [] as Array<{ name: string; count: number; frequency: string }>);

  const mostFrequentCares = careFrequency.sort((a, b) => b.count - a.count).slice(0, 5);

  return {
    totalAnimals: animals.length,
    totalCares: cares.length,
    animalsByHabitat,
    animalsBySpecies,
    animalsByCountry,
    mostFrequentCares,
  };
}
