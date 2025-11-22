import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Heart } from "lucide-react";

import { ConfirmDialog } from "@/components/features/ConfirmDialog";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { CareCard } from "@/components/features/CareCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { useCares } from "@/hooks/useCares";

export const CaresList = () => {
  const navigate = useNavigate();
  const { cares, loading, fetchCares, deleteCare } = useCares();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchCares();
  }, []);

  const handleEdit = (id: number) => {
    navigate(`/cares/${id}/edit`);
  };

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      setIsDeleting(true);
      const success = await deleteCare(deleteId);
      setIsDeleting(false);
      if (success) {
        setDeleteId(null);
      }
    }
  };

  if (loading && cares.length === 0) {
    return <LoadingSpinner text="Carregando cuidados..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cuidados</h1>
          <p className="text-gray-600 mt-2">Gerencie os tipos de cuidados do zoológico</p>
        </div>
        <Button onClick={() => navigate("/cares/new")}>
          <Plus className="w-5 h-5" />
          Novo Cuidado
        </Button>
      </div>

      {cares.length === 0 ? (
        <EmptyState
          icon={<Heart className="w-16 h-16" />}
          title="Nenhum cuidado encontrado"
          description="Comece cadastrando o primeiro tipo de cuidado"
          action={
            <Button onClick={() => navigate("/cares/new")}>
              <Plus className="w-5 h-5" />
              Cadastrar Cuidado
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cares.map((care) => (
            <CareCard key={care.id} care={care} onEdit={handleEdit} onDelete={setDeleteId} />
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Remover Cuidado"
        message="Tem certeza que deseja remover este cuidado? Esta ação não pode ser desfeita."
        isLoading={isDeleting}
      />
    </div>
  );
};
