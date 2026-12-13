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
    dialog: {
      title: "Anuluj wydarzenie",
      message: (title: string) =>
        `Czy na pewno chcesz anulować wydarzenie „${title}”? Wydarzenie nie odbędzie się.`,
    },
    toastSuccess: {
      title: "Anulowano wydarzenie",
      message: "Wydarzenie zostało anulowane.",
    },
  },
  edit: {
    label: "Edytuj",
    icon: Pencil,
    variant: "outline",
    action: ["href", (id: string) => `/my-events/${id}/edit`],
    dialog: null,
    toastSuccess: null,
  },
  view: {
    label: "Zobacz",
    icon: Eye,
    variant: "outline",
    action: [
      "href",
      (id: string, title: string) =>
        `/events/${id}?title=${encodeURIComponent(title)}`,
    ],
    dialog: null,
    toastSuccess: null,
  },
  register: {
    label: "Zapisz",
    icon: UserPlus,
    variant: "purple",
    action: ["action", registerEvent],
    dialog: {
      title: "Zapisz się na wydarzenie",
      message: (title: string) =>
        `Czy chcesz zapisać się na wydarzenie „${title}”?`,
    },
    toastSuccess: {
      title: "Zapisano na wydarzenie",
      message: "Wydarzenie znajdziesz w sekcji „Moje zapisy”.",
    },
  },
  join: {
    label: "Dołącz",
    icon: UserPlus,
    variant: "warning",
    action: ["action", joinEvent],
    dialog: {
      title: "Dołącz do listy oczekujących",
      message: (title: string) =>
        `Czy chcesz dołączyć do listy oczekujących na wydarzenie „${title}”?`,
    },
    toastSuccess: {
      title: "Dołączono do listy oczekujących",
      message: "Oczekujesz na zwolnienie miejsca na wydarzeniu.",
    },
  },
  unregister: {
    label: "Wypisz",
    icon: UserMinus,
    variant: "warning",
    action: ["action", unregisterEvent],
    dialog: {
      title: "Zrezygnuj z uczestnictwa",
      message: (title: string) =>
        `Czy na pewno chcesz zrezygnować z uczestnictwa w wydarzeniu „${title}”?`,
    },
    toastSuccess: {
      title: "Zrezygnowano z uczestnictwa",
      message: "Twój zapis na wydarzenie został usunięty.",
    },
  },
} as const;

export type EventCardActionType = keyof typeof EVENT_CARD_ACTIONS_CONFIG;

export type ActionConfig =
  (typeof EVENT_CARD_ACTIONS_CONFIG)[EventCardActionType];

export type ToastSuccess = Exclude<ActionConfig["toastSuccess"], null>;
