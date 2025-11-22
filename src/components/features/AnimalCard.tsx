import { Link } from "react-router-dom";
import { Calendar, MapPin, Footprints, Edit, Trash2 } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import { formatDate, formatAge } from "@/utils/formatters";

import { Animal } from "@/types";

interface AnimalCardProps {
  animal: Animal;
  onDelete: (id: number) => void;
}

export const AnimalCard = ({ animal, onDelete }: AnimalCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <Link to={`/animals/${animal.id}`}>
              <h3 className="text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors">{animal.name}</h3>
            </Link>
            <Badge variant="default" className="mt-1">
              {animal.species}
            </Badge>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{animal.description}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Footprints className="w-4 h-4 text-primary-600" />
            <span>Habitat: {animal.habitat}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <MapPin className="w-4 h-4 text-primary-600" />
            <span>{animal.originCountry}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Calendar className="w-4 h-4 text-primary-600" />
            <span>
              {formatDate(animal.birthDate)} ({formatAge(animal.birthDate)})
            </span>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-gray-200">
          <Link to={`/animals/${animal.id}/edit`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              <Edit className="w-4 h-4" />
              Editar
            </Button>
          </Link>
          <Button variant="danger" size="sm" onClick={() => onDelete(animal.id)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
