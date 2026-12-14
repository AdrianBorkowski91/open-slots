import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { pl } from "react-day-picker/locale/pl";

export default function formatDateRange(date?: DateRange): string {
  if (!date?.from) return "Wybierz zakres dat";

  const from = format(date.from, "dd.MM.y", { locale: pl });

  if (!date.to) return from;

  return `${from} - ${format(date.to, "dd.MM.y", { locale: pl })}`;
}
