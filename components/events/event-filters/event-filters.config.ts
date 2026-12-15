import { ComponentType } from "react";
import CategoryFilter from "@/components/events/event-filters/category-filter";
import RegistrationStatusFilter from "@/components/events/event-filters/registration-status-filter";
import StatusFilter from "@/components/events/event-filters/status-filter";

export type FilterType = "category" | "registration" | "status";

export const FILTER_COMPONENTS: Record<FilterType, ComponentType> = {
  category: CategoryFilter,
  registration: RegistrationStatusFilter,
  status: StatusFilter,
};
