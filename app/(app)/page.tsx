import { getPublishedEvents } from "@/lib/data/events/service";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";
import EventFilters from "@/components/events/event-filters/event-filters";
import EventCardList from "@/components/events/event-card-list/event-card-list";
import CardsPagination from "@/components/shared/cards-pagination/cards-pagination";

export default async function Events() {
  const eventCards = await getPublishedEvents();

  return (
    <TitlePageHeader
      title={"Katalog wydarzeń"}
      description={
        "Odkrywaj ciekawe wydarzenia, warsztaty i spotkania. Zapisz się i dołącz do społeczności."
      }
    >
      <EventFilters />
      <EventCardList eventCards={eventCards} />
      <CardsPagination currentPage={2} />
    </TitlePageHeader>
  );
}
