import { LucideIcon } from "lucide-react/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectOption<K> {
  label: string;
  value: K;
}

interface SelectIconProps<K> {
  icon: LucideIcon;
  selectOptions: readonly SelectOption<K>[];
  placeholder?: string;
  defaultValue?: NoInfer<K>;
}

export default function SelectIcon<K extends string>({
  icon: Icon,
  selectOptions,
  placeholder = "",
  defaultValue,
}: SelectIconProps<K>) {
  return (
    <Select items={selectOptions} defaultValue={defaultValue}>
      <SelectTrigger className="w-full">
        <Icon className="size-4" />
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent>
        {selectOptions.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
