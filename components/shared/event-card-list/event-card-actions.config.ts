import { Eye, Pencil, Trash2, UserMinus, UserPlus } from "lucide-react";
import {
  cancelEvent,
  joinEvent,
  registerEvent,
  unregisterEvent,
} from "@/lib/data/events/actions";

export const EVENT_CARD_ACTIONS_CONFIG = {
  cancel: {
    label: "Anuluj",
    icon: Trash2,
    variant: "destructive",
    action: ["action", cancelEvent],
  },
  edit: {
    label: "Edytuj",
    icon: Pencil,
    variant: "outline",
    action: ["href", (id: string) => `/my-events/${id}/edit`],
  },
  view: {
    label: "Zobacz",
    icon: Eye,
    variant: "outline",
    action: ["href", (id: string) => `/events/${id}`],
  },
  register: {
    label: "Zapisz",
    icon: UserPlus,
    variant: "purple",
    action: ["action", registerEvent],
  },
  join: {
    label: "Dołącz",
    icon: UserPlus,
    variant: "warning",
    action: ["action", joinEvent],
  },
  unregister: {
    label: "Wypisz",
    icon: UserMinus,
    variant: "warning",
    type: "action",
    action: ["action", unregisterEvent],
  },
} as const;

export type EventCardActionType = keyof typeof EVENT_CARD_ACTIONS_CONFIG;

export type ActionConfig =
  (typeof EVENT_CARD_ACTIONS_CONFIG)[EventCardActionType];
