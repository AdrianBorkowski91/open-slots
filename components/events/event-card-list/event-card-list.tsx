import type { ParticipantEventCard } from "@/lib/data/events/types";
import EventCardItem from "@/components/events/event-card-list/event-card-item";

interface EventCardListProps {
  eventCards: ParticipantEventCard[];
}

export default function EventCardList({ eventCards }: EventCardListProps) {
  return (
    <div className={"flex flex-col gap-4 my-8"}>
      {eventCards.map((eventCard) => (
        <EventCardItem key={eventCard.id} eventCard={eventCard} />
      ))}
    </div>
  );
}
