import type { Prisma } from "@/lib/generated/prisma/client";
import type { eventCardSelect } from "@/lib/data/events/repository";
import type { EventStatus } from "@/lib/generated/prisma/enums";

export type ReadOnlyEventCard = Omit<
  Prisma.EventGetPayload<{
    select: typeof eventCardSelect;
  }>,
  "_count"
> & {
  occupiedPlaces: number;
  mode: "readOnly";
};

export type ParticipantEventCard = Omit<ReadOnlyEventCard, "mode"> & {
  registrationStatus: RegistrationStatus;
  mode: "participant";
};

export type OrganizerEventCard = Omit<ReadOnlyEventCard, "mode"> & {
  status: EventStatus;
  mode: "organizer";
};

export type RegistrationStatus = "registered" | "waitlisted" | null;

export type EventCard =
  ReadOnlyEventCard | ParticipantEventCard | OrganizerEventCard;
