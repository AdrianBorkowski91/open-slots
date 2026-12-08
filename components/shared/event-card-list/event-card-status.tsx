import type {
  OrganizerEventCard,
  ParticipantEventCard,
} from "@/lib/data/events/types";
import { Badge } from "@/components/ui/badge";
import { EVENT_CARD_STATUSES_CONFIG } from "@/components/shared/event-card-list/event-card-status.config";

interface EventCardStatusProps {
  eventCardStatusData: Readonly<
    | Pick<ParticipantEventCard, "registrationStatus" | "mode">
    | Pick<OrganizerEventCard, "status" | "mode">
  >;
}

export default function EventCardStatus({
  eventCardStatusData,
}: EventCardStatusProps) {
  const status =
    eventCardStatusData.mode === "organizer"
      ? eventCardStatusData.status
      : eventCardStatusData.registrationStatus;

  if (status === null) return null;

  const { variant, label, icon: Icon } = EVENT_CARD_STATUSES_CONFIG[status];

  return (
    <Badge className={"p-3"} variant={variant || "default"}>
      <Icon /> {label}
    </Badge>
  );
}
