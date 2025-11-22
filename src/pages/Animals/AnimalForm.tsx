import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Textarea } from "@/components/ui/TextArea";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

import { animalSchema, AnimalFormData } from "@/schemas/animalSchema";
import { useAnimals } from "@/hooks/useAnimals";

export const AnimalForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAnimalById, createAnimal, updateAnimal, loading } = useAnimals();

  const [isLoadingData, setIsLoadingData] = useState(!!id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<AnimalFormData>({
    resolver: zodResolver(animalSchema),
  });

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      const animal = await getAnimalById(Number(id));
      if (animal) {
        setValue("name", animal.name);
        setValue("description", animal.description);
        setValue("birthDate", animal.birthDate);
        setValue("species", animal.species);
        setValue("habitat", animal.habitat);
        setValue("originCountry", animal.originCountry);
      }
      setIsLoadingData(false);
    };

    load();
  }, [id, getAnimalById, setValue]);

  const onSubmit = async (data: AnimalFormData) => {
    let result;

    if (id) {
      result = await updateAnimal(Number(id), data);
    } else {
      result = await createAnimal(data);
    }

    if (result) {
      navigate("/animals");
    }
  };

  if (isLoadingData) {
    return <LoadingSpinner text="Carregando dados do animal..." />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">{id ? "Editar Animal" : "Novo Animal"}</h1>
          <p className="text-gray-600 mt-2">Preencha os dados do animal abaixo</p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Nome + Espécie */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Nome" placeholder="Ex: Simba" error={errors.name?.message} {...register("name")} />

            <Input label="Espécie" placeholder="Ex: Leão" error={errors.species?.message} {...register("species")} />
          </div>

          {/* Descrição */}
          <Textarea label="Descrição" placeholder="Descreva o animal..." error={errors.description?.message} {...register("description")} />

          {/* Data de Nascimento / Habitat / País */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input type="date" label="Data de Nascimento" error={errors.birthDate?.message} {...register("birthDate")} />

            <Input label="Habitat" placeholder="Ex: Savana" error={errors.habitat?.message} {...register("habitat")} />

            <Input
              label="País de Origem"
              placeholder="Ex: África do Sul"
              error={errors.originCountry?.message}
              {...register("originCountry")}
            />
          </div>

          {/* Botões */}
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
