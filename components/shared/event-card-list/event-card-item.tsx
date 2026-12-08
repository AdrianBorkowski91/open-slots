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
import { EVENT_CARD_ACTIONS_CONFIG } from "@/components/shared/event-card-list/event-card-action.config";
import { EVENT_THUMBNAIL_PLACEHOLDER_URL } from "@/lib/consts";
import { formatDate } from "@/lib/utils/date";
import EventCardStatus from "@/components/shared/event-card-list/event-card-status";
import getAvailableEventActions from "@/components/shared/event-card-list/event-card-action.utils";
import EventCardAction from "@/components/shared/event-card-list/event-card-action";
import OrganizerProfile from "@/components/shared/organizer-profile/organizer-profile";

export interface EventCardItemProps {
  eventCard: EventCard;
}

export default function EventCardItem({ eventCard }: EventCardItemProps) {
  return (
    <Item
      variant="outline"
      className={"gap-6 flex-col md:flex-row"}
      title={eventCard.title}
    >
      <ItemMedia
        variant={"image"}
        className="relative object-cover aspect-8/3 overflow-hidden rounded-md w-[30%] h-auto"
      >
        <Image
          src={eventCard.thumbnailUrl ?? EVENT_THUMBNAIL_PLACEHOLDER_URL}
          alt={eventCard.title}
          width={300}
          height={200}
        />
      </ItemMedia>

      <ItemContent className={"flex flex-col gap-4"}>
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
        <OrganizerProfile
          image={eventCard.organizer.avatarUrl}
          name={eventCard.organizer.name}
        />
      </ItemContent>
      <ItemActions>
        <div className={"flex flex-col gap-3 items-end"}>
          {eventCard.mode !== "readOnly" && (
            <EventCardStatus eventCardStatusData={eventCard} />
          )}
          <div className={"flex gap-2 "}>
            {getAvailableEventActions(eventCard).map((action) => (
              <EventCardAction
                id={eventCard.id}
                title={eventCard.title}
                key={action}
                {...EVENT_CARD_ACTIONS_CONFIG[action]}
              />
            ))}
          </div>
        </div>
      </ItemActions>
    </Item>
  );
}
