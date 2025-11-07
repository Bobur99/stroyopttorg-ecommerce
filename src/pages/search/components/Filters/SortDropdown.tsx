import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SortDropdownProps {
  value: string;
  onChange: (v: string) => void;
}

const SortDropdown: React.FC<SortDropdownProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center"> <span className="mr-2.5">Сортировка:</span>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-11 px-5 py-[18px]  text-[15px]">
          <SelectValue placeholder="Сортировка" />
        </SelectTrigger>
        <SelectContent className="text-[15px]">
          <SelectItem value="asc">Цена по возрастанию</SelectItem>
          <SelectItem value="desc">Цена по убыванию</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default SortDropdown;
