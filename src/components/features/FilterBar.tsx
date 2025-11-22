import { useState } from "react";
import { Filter, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";

import { AnimalFilters } from "@/types";

interface FilterBarProps {
  onFilter: (filters: AnimalFilters) => void;
  onClear: () => void;
}

export const FilterBar = ({ onFilter, onClear }: FilterBarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<AnimalFilters>({
    habitat: "",
    species: "",
    originCountry: "",
  });

  const hasActiveFilters = Object.values(filters).some((value) => value !== "");

  const handleApply = () => {
    const activeFilters: AnimalFilters = {};
    if (filters.habitat) activeFilters.habitat = filters.habitat;
    if (filters.species) activeFilters.species = filters.species;
    if (filters.originCountry) activeFilters.originCountry = filters.originCountry;
    onFilter(activeFilters);
  };

  const handleClear = () => {
    setFilters({ habitat: "", species: "", originCountry: "" });
    onClear();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
        >
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filtros</span>
          {hasActiveFilters && (
            <Badge variant="success" className="ml-2">
              Ativos
            </Badge>
          )}
        </button>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleClear}>
            <X className="w-4 h-4" />
            Limpar
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
          <Input
            placeholder="Habitat"
            value={filters.habitat || ""}
            onChange={(e) => setFilters({ ...filters, habitat: e.target.value })}
          />
          <Input
            placeholder="Espécie"
            value={filters.species || ""}
            onChange={(e) => setFilters({ ...filters, species: e.target.value })}
          />
          <Input
            placeholder="País de Origem"
            value={filters.originCountry || ""}
            onChange={(e) => setFilters({ ...filters, originCountry: e.target.value })}
          />
          <div className="md:col-span-3 flex justify-end">
            <Button onClick={handleApply}>Aplicar Filtros</Button>
          </div>
        </div>
      )}
    </div>
  );
};
