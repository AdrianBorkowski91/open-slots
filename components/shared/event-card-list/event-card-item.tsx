import Image from "next/image";
import { Calendar, MapPin, Users } from "lucide-react";
import type { EventCard } from "@/lib/data/events/types";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import MetaData from "@/components/shared/meta-data/meta-data";
import EventCardAction from "@/components/shared/event-card-list/event-card-action";
import {
  EVENT_CARD_ACTIONS_CONFIG,
  EventCardActionType,
} from "@/components/shared/event-card-list/event-card-actions.config";
import { EVENT_THUMBNAIL_PLACEHOLDER_URL } from "@/lib/consts";
import { formatDate } from "@/lib/utils/date";

export type EventCardActions =
  EventCardActionType[] | ((event: EventCard) => EventCardActionType[]);

interface EventCardItemProps {
  eventCard: EventCard;
  actions: EventCardActions;
}

export default function EventCardItem({
  eventCard,
  actions,
}: EventCardItemProps) {
  const eventActions =
    typeof actions === "function" ? actions(eventCard) : [...actions];
  return (
    <Item variant="outline" className={"gap-6"} title={eventCard.title}>
      <ItemMedia
        variant={"image"}
        className="relative object-cover aspect-8/3 overflow-hidden rounded-md w-[30%] h-auto  "
      >
        <Image
          src={eventCard.thumbnailUrl ?? EVENT_THUMBNAIL_PLACEHOLDER_URL}
          alt={eventCard.title}
          width={300}
          height={200}
        />
      </ItemMedia>

      <ItemContent className={"flex flex-col gap-"}>
        <ItemTitle className="text-xl font-bold">{eventCard.title}</ItemTitle>
        <ItemDescription>{eventCard.shortDescription}</ItemDescription>
        <MetaData
          items={[
            {
              content: (
                <time dateTime={eventCard.date.toDateString()}>
                  {formatDate(eventCard.date)}
                </time>
              ),
              icon: MapPin,
            },
            { content: eventCard.city.name, icon: Calendar },
            {
              content: `${eventCard.occupiedPlaces} z ${eventCard.maxPlaces} miejsc`,
              icon: Users,
            },
          ]}
        />
      </ItemContent>
      <ItemActions>
        {eventActions.map((action) => (
          <EventCardAction
            id={"id"}
            key={action}
            {...EVENT_CARD_ACTIONS_CONFIG[action]}
          />
        ))}
      </ItemActions>
    </Item>
  );
}
