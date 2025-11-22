import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Footprints, Edit, Plus, X } from "lucide-react";
import { toast } from "sonner";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { formatDate, formatAge } from "@/utils/formatters";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

import { animalCareService } from "@/services/animalCareService";
import { useAnimals } from "@/hooks/useAnimals";
import { useCares } from "@/hooks/useCares";

import { Animal, Care } from "@/types";

export const AnimalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAnimalById } = useAnimals();
  const { cares, fetchCares } = useCares();
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [animalCares, setAnimalCares] = useState<Care[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);

  useEffect(() => {
    loadData();
    fetchCares();
  }, [id]);

  const loadData = async () => {
    if (!id) return;
    setLoading(true);
    const animalData = await getAnimalById(Number(id));
    if (animalData) {
      setAnimal(animalData);
      await loadAnimalCares(Number(id));
    }
    setLoading(false);
  };

  const loadAnimalCares = async (animalId: number) => {
    try {
      const caresData = await animalCareService.getAnimalCares(animalId);
      setAnimalCares(caresData);
    } catch {
      toast.error("Erro ao carregar cuidados do animal");
    }
  };

  const handleAssignCare = async (careId: number) => {
    if (!id) return;
    setIsAssigning(true);
    try {
      await animalCareService.assignCare(Number(id), careId);
      await loadAnimalCares(Number(id));
      toast.success("Cuidado associado com sucesso!");
      setIsAddModalOpen(false);
    } catch {
      toast.error("Erro ao associar cuidado");
    } finally {
      setIsAssigning(false);
    }
  };

  const handleRemoveCare = async (careId: number) => {
    if (!id) return;
    try {
      await animalCareService.removeCare(Number(id), careId);
      await loadAnimalCares(Number(id));
      toast.success("Cuidado removido com sucesso!");
    } catch {
      toast.error("Erro ao remover cuidado");
    }
  };

  const availableCares = cares.filter((care) => !animalCares.some((ac) => ac.id === care.id));

  if (loading) {
    return <LoadingSpinner text="Carregando detalhes..." />;
  }

  if (!animal) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Animal não encontrado</p>
        <Button onClick={() => navigate("/animals")} className="mt-4">
          Voltar para lista
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{animal.name}</h1>
          <Badge variant="default" className="mt-2">
            {animal.species}
          </Badge>
        </div>
        <Link to={`/animals/${id}/edit`}>
          <Button variant="outline">
            <Edit className="w-5 h-5" />
            Editar
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">Descrição</h2>
              <p className="text-gray-700">{animal.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Footprints className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Habitat</p>
                  <p className="font-semibold text-gray-900">{animal.habitat}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">País de Origem</p>
                  <p className="font-semibold text-gray-900">{animal.originCountry}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Data de Nascimento</p>
                  <p className="font-semibold text-gray-900">{formatDate(animal.birthDate)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Idade</p>
                  <p className="font-semibold text-gray-900">{formatAge(animal.birthDate)}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Cuidados</h2>
              <Button size="sm" onClick={() => setIsAddModalOpen(true)} disabled={availableCares.length === 0}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {animalCares.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">Nenhum cuidado associado</p>
            ) : (
              <div className="space-y-3">
                {animalCares.map((care) => (
                  <div
                    key={care.id}
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200 group hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{care.name}</p>
                        <Badge variant="success" className="mt-1">
                          {care.frequency}
                        </Badge>
                      </div>
                      <button
                        onClick={() => handleRemoveCare(care.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Adicionar Cuidado">
        <div className="space-y-3">
          {availableCares.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">Todos os cuidados já foram associados</p>
          ) : (
            availableCares.map((care) => (
              <button
                key={care.id}
                onClick={() => handleAssignCare(care.id)}
                disabled={isAssigning}
                className="w-full p-3 text-left bg-gray-50 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors disabled:opacity-50"
              >
                <p className="font-semibold text-gray-900">{care.name}</p>
                <p className="text-sm text-gray-600 mt-1">{care.description}</p>
                <Badge variant="success" className="mt-2">
                  {care.frequency}
                </Badge>
              </button>
            ))
          )}
        </div>
      </Modal>
    </div>
  );
};
