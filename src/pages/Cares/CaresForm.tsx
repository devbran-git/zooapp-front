import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Textarea } from "@/components/ui/TextArea";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

import { careSchema, CareFormData } from "@/schemas/careSchema";
import { useCares } from "@/hooks/useCares";

const frequencyOptions = [
  { value: "", label: "Selecione a frequência" },
  { value: "Diária", label: "Diária" },
  { value: "Semanal", label: "Semanal" },
  { value: "Quinzenal", label: "Quinzenal" },
  { value: "Mensal", label: "Mensal" },
  { value: "Trimestral", label: "Trimestral" },
  { value: "Semestral", label: "Semestral" },
  { value: "Anual", label: "Anual" },
];

export const CareForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCareById, createCare, updateCare, loading } = useCares();
  const [isLoadingData, setIsLoadingData] = useState(!!id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<CareFormData>({
    resolver: zodResolver(careSchema),
  });

  useEffect(() => {
    if (!id) return;

    const fetch = async () => {
      const care = await getCareById(Number(id));

      if (care) {
        setValue("name", care.name);
        setValue("description", care.description);
        setValue("frequency", care.frequency);
      }

      setIsLoadingData(false);
    };

    fetch();
  }, [id, getCareById, setValue]);

  const onSubmit = async (data: CareFormData) => {
    let result;

    if (id) {
      result = await updateCare(Number(id), data);
    } else {
      result = await createCare(data);
    }

    if (result) {
      navigate("/cares");
    }
  };

  if (isLoadingData) {
    return <LoadingSpinner text="Carregando dados do cuidado..." />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{id ? "Editar Cuidado" : "Novo Cuidado"}</h1>
          <p className="text-gray-600 mt-2">Preencha os dados do cuidado abaixo</p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <Input
            label="Nome do Cuidado"
            placeholder="Ex: Alimentação, Vacinação, etc."
            error={errors.name?.message}
            {...register("name")}
          />

          <Textarea
            label="Descrição"
            placeholder="Descreva o cuidado..."
            error={errors.description?.message}
            {...register("description")}
          />

          <Select label="Frequência" options={frequencyOptions} error={errors.frequency?.message} {...register("frequency")} />

          <div className="flex gap-4 pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" isLoading={loading}>
              {id ? "Atualizar" : "Cadastrar"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
