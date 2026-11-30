import type { EventCard } from "@/lib/data/events/types";
import EventCardItem, {
  type EventCardActions,
} from "@/components/shared/event-card-list/event-card-item";

interface EventCardListProps {
  eventCards: EventCard[];
  actions: EventCardActions;
}

export default function EventCardList({
  eventCards,
  actions,
}: EventCardListProps) {
  return (
    <div className={"flex flex-col gap-4 mt-8"}>
      {eventCards.map((eventCard) => (
        <EventCardItem
          key={eventCard.id}
          eventCard={eventCard}
          actions={actions}
        />
      ))}
    </div>
  );
}
