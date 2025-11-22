import { Edit, Trash2, Clock } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import { Care } from "@/types";

interface CareCardProps {
  care: Care;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export const CareCard = ({ care, onEdit, onDelete }: CareCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900">{care.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Clock className="w-4 h-4 text-primary-600" />
              <Badge variant="success">{care.frequency}</Badge>
            </div>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-4">{care.description}</p>

        <div className="flex gap-2 pt-4 border-t border-gray-200">
          <Button variant="outline" size="sm" onClick={() => onEdit(care.id)} className="flex-1">
            <Edit className="w-4 h-4" />
            Editar
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(care.id)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
