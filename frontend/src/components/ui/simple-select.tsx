import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

interface Option {
  value: string;
  label: string;
}

export interface SimpleSelectProps {
  value: string;
  onValueChange: (v: string) => void;
  placeholder?: string;
  "aria-label"?: string;
  items: Record<string, string> | Option[];
}

export function SimpleSelect({ value, onValueChange, placeholder, "aria-label": ariaLabel, items }: SimpleSelectProps) {
  const options = Array.isArray(items)
    ? items
    : Object.entries(items).map(([v, label]) => ({ value: v, label }));
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger aria-label={ariaLabel}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}


