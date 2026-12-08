import type { EventCardActionType } from "@/components/shared/event-card-list/event-card-action.config";
import type { EventCard } from "@/lib/data/events/types";
import { EventStatus } from "@/lib/generated/prisma/enums";

export default function getAvailableEventActions(
  eventCard: EventCard,
): EventCardActionType[] {
  switch (eventCard.mode) {
    case "organizer": {
      switch (eventCard.status) {
        case EventStatus.DRAFT:
          return ["edit", "cancel", "view"];
        case EventStatus.PUBLISHED:
          return ["cancel", "view"];
        case EventStatus.CANCELLED:
          return [];
        case EventStatus.ARCHIVED:
          return ["view"];

        default:
          return eventCard.status satisfies never;
      }
    }
    case "participant": {
      if (eventCard.registrationStatus !== null) {
        return ["unregister", "view"];
      }

      return eventCard.occupiedPlaces >= eventCard.maxPlaces
        ? ["join", "view"]
        : ["register", "view"];
    }
    case "readOnly":
      return ["view"];
    default:
      return eventCard satisfies never;
  }
}
