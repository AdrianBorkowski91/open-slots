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
import { EVENT_CARD_ACTIONS_CONFIG } from "@/components/events/event-card-list/event-card-action.config";
import { EVENT_THUMBNAIL_PLACEHOLDER_URL } from "@/lib/consts";
import { formatDate } from "@/lib/utils/date";
import EventCardStatus from "@/components/events/event-card-list/event-card-status";
import getAvailableEventActions from "@/components/events/event-card-list/event-card-action.utils";
import EventCardAction from "@/components/events/event-card-list/event-card-action";
import OrganizerProfile from "@/components/events/organizer-profile/organizer-profile";

export interface EventCardItemProps {
  eventCard: EventCard;
}

export default function EventCardItem({ eventCard }: EventCardItemProps) {
  return (
    <Item
      variant="outline"
      className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-[30%_minmax(0,1fr)_20rem] gap-6"
      title={eventCard.title}
    >
      <ItemMedia
        variant={"image"}
        className="relative self-stretch min-h-[15rem] overflow-hidden rounded-md w-full lg:row-span-2 2xl:row-span-1"
      >
        <Image
          src={eventCard.thumbnailUrl ?? EVENT_THUMBNAIL_PLACEHOLDER_URL}
          alt={eventCard.title}
          className="w-full h-auto"
          fill
          sizes="(min-width: 1536px) 30vw, (min-width: 1024px) 50vw, 100vw"
        />
      </ItemMedia>

      <ItemContent className="flex flex-col gap-2 w-full min-w-0">
        <ItemTitle className="text-xl font-bold">{eventCard.title}</ItemTitle>
        <ItemDescription>{eventCard.shortDescription}</ItemDescription>
        <MetaData
          items={[
            {
              content: (
                <time dateTime={eventCard.date.toISOString()}>
                  {formatDate(eventCard.date)}
                </time>
              ),
              icon: Calendar,
            },
            { content: eventCard.city.name, icon: MapPin },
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
      <ItemActions className="w-full lg:col-start-2 2xl:col-start-3">
        <div className="flex gap-3 items-end flex-col lg:flex-row lg:items-center lg:justify-end w-full">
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
