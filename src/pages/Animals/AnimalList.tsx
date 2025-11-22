import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Squirrel } from "lucide-react";

import { ConfirmDialog } from "@/components/features/ConfirmDialog";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { AnimalCard } from "@/components/features/AnimalCard";
import { FilterBar } from "@/components/features/FilterBar";
import { EmptyState } from "@/components/ui/EmptyState";

import { Button } from "@/components/ui/Button";

import { useAnimals } from "@/hooks/useAnimals";
import { AnimalFilters } from "@/types";

export const AnimalsList = () => {
  const { animals, loading, fetchAnimals, deleteAnimal, setFilters } = useAnimals();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchAnimals();
  }, []);

  const handleFilter = (filters: AnimalFilters) => {
    setFilters(filters);
    fetchAnimals(filters);
  };

  const handleClearFilters = () => {
    setFilters({});
    fetchAnimals({});
  };

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      setIsDeleting(true);
      const success = await deleteAnimal(deleteId);
      setIsDeleting(false);
      if (success) {
        setDeleteId(null);
      }
    }
  };

  if (loading && animals.length === 0) {
    return <LoadingSpinner text="Carregando animais..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Animais</h1>
          <p className="text-gray-600 mt-2">Gerencie todos os animais do zoológico</p>
        </div>
        <Link to="/animals/new">
          <Button>
            <Plus className="w-5 h-5" />
            Novo Animal
          </Button>
        </Link>
      </div>

      <FilterBar onFilter={handleFilter} onClear={handleClearFilters} />

      {animals.length === 0 ? (
        <EmptyState
          icon={<Squirrel className="w-16 h-16" />}
          title="Nenhum animal encontrado"
          description="Comece cadastrando o primeiro animal do zoológico"
          action={
            <Link to="/animals/new">
              <Button>
                <Plus className="w-5 h-5" />
                Cadastrar Animal
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} onDelete={setDeleteId} />
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Remover Animal"
        message="Tem certeza que deseja remover este animal? Esta ação não pode ser desfeita."
        isLoading={isDeleting}
      />
    </div>
  );
};
