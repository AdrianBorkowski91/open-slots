import type { ParticipantEventCard } from "@/lib/data/events/types";
import type { FindPublishedEventRepository } from "@/lib/data/events/repository";

export const mapToEventCard = ({
  _count,
  registrations: [registration],
  ...event
}: FindPublishedEventRepository): ParticipantEventCard => ({
  ...event,
  mode: "participant",
  occupiedPlaces: _count.registrations,
  registrationStatus: !registration
    ? null
    : registration.isWaitlisted
      ? "waitlisted"
      : "registered",
});
