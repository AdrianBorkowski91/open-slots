import { EventStatus } from "@/lib/generated/prisma/enums";
import {
  Archive,
  CircleCheck,
  CircleX,
  Clock,
  FilePen,
  Globe,
} from "lucide-react";

export const EVENT_CARD_STATUSES_CONFIG = {
  registered: {
    label: "Zapisano",
    variant: "green",
    icon: CircleCheck,
  },
  waitlisted: {
    label: "W kolejce",
    variant: "yellow",
    icon: Clock,
  },
  [EventStatus.DRAFT]: {
    label: "Szkic",
    variant: "yellow",
    icon: FilePen,
  },
  [EventStatus.PUBLISHED]: {
    label: "Opublikowane",
    variant: "green",
    icon: Globe,
  },
  [EventStatus.CANCELLED]: {
    label: "Anulowane",
    variant: "red",
    icon: CircleX,
  },
  [EventStatus.ARCHIVED]: {
    label: "Zarchiwizowane",
    variant: "gray",
    icon: Archive,
  },
} as const;
