import { useEffect, useMemo } from "react";
import { Squirrel, Heart, MapPin, PieChart } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { StatCard } from "@/components/features/StatCard";
import { Card } from "@/components/ui/Card";

import { calculateStatistics } from "@/utils/calculateStatistics";
import { useAnimals } from "@/hooks/useAnimals";
import { useCares } from "@/hooks/useCares";

import { Statistics } from "@/types";

export const Dashboard = () => {
  const { animals, loading: animalsLoading, fetchAnimals } = useAnimals();
  const { cares, loading: caresLoading, fetchCares } = useCares();

  useEffect(() => {
    fetchAnimals();
    fetchCares();
  }, []);

  const statistics: Statistics = useMemo(() => {
    return calculateStatistics(animals, cares);
  }, [animals, cares]);

  if (animalsLoading || caresLoading) {
    return <LoadingSpinner text="Carregando estatísticas..." />;
  }

  if (!statistics) {
    return null;
  }

  const topHabitats = Object.entries(statistics.animalsByHabitat)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const topSpecies = Object.entries(statistics.animalsBySpecies)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Visão geral do gerenciamento do zoológico</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total de Animais"
          value={statistics.totalAnimals}
          icon={<Squirrel className="w-6 h-6" />}
          description="Animais cadastrados"
        />
        <StatCard
          title="Total de Cuidados"
          value={statistics.totalCares}
          icon={<Heart className="w-6 h-6" />}
          description="Tipos de cuidados"
        />
        <StatCard
          title="Habitats"
          value={Object.keys(statistics.animalsByHabitat).length}
          icon={<MapPin className="w-6 h-6" />}
          description="Diferentes habitats"
        />
        <StatCard
          title="Espécies"
          value={Object.keys(statistics.animalsBySpecies).length}
          icon={<PieChart className="w-6 h-6" />}
          description="Espécies diferentes"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Habitats mais Populares</h2>
            <div className="space-y-3">
              {topHabitats.map(([habitat, count]) => (
                <div key={habitat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{habitat}</span>
                    <span className="text-sm text-gray-500">{count} animais</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(count / statistics.totalAnimals) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Espécies mais Comuns</h2>
            <div className="space-y-3">
              {topSpecies.map(([species, count]) => (
                <div key={species}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{species}</span>
                    <span className="text-sm text-gray-500">{count} animais</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${(count / statistics.totalAnimals) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Tipos de Cuidados Cadastrados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {statistics.mostFrequentCares.map((care) => (
                <div key={care.name} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h3 className="font-semibold text-gray-900">{care.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{care.frequency}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Animais por País de Origem</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {Object.entries(statistics.animalsByCountry)
                .sort(([, a], [, b]) => b - a)
                .map(([country, count]) => (
                  <div key={country} className="p-3 bg-primary-50 rounded-lg border border-primary-200">
                    <p className="text-sm font-semibold text-primary-900">{country}</p>
                    <p className="text-xs text-primary-700 mt-1">
                      {count} {count === 1 ? "animal" : "animais"}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
