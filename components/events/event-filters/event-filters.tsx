import { Separator } from "@/components/ui/separator";
import SearchFilter from "@/components/events/event-filters/search-filter";
import DatePickerWithRange from "@/components/events/event-filters/date-filter";
import LocationFilter from "@/components/events/event-filters/location-filter";
import SortSelect from "@/components/events/event-filters/sort-select";
import { FILTER_COMPONENTS } from "@/components/events/event-filters/event-filters.config";

type FilterType = "category" | "registration" | "status";

interface EventFiltersProps {
  filterType?: FilterType;
}

export default function EventFilters({
  filterType = "category",
}: EventFiltersProps) {
  const FilterComponent = FILTER_COMPONENTS[filterType];

  return (
    <div>
      <FilterComponent />
      <Separator />
      <div className="mt-4 grid grid-cols-12 gap-4">
        <div className="col-span-12 2xl:col-span-6">
          <SearchFilter />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-4 2xl:col-span-2">
          <LocationFilter />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-4 2xl:col-span-2">
          <DatePickerWithRange />
        </div>
        <div className="col-span-12 lg:col-span-4 2xl:col-span-2">
          <SortSelect />
        </div>
      </div>
    </div>
  );
}
