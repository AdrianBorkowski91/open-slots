import { Suspense } from "react";
import { auth } from "@/auth";
import { connection } from "next/server";
import { getPublishedEvents } from "@/lib/data/events/service";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";
import EventFilters from "@/components/events/event-filters/event-filters";
import EventCardList from "@/components/events/event-card-list/event-card-list";
import CardsPagination from "@/components/shared/cards-pagination/cards-pagination";

export default function Events() {
  return (
    <Suspense fallback={<p>Ładowanie wydarzeń...</p>}>
      <EventsContent />
    </Suspense>
  );
}

async function EventsContent() {
  await connection();

  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  const eventCards = await getPublishedEvents(session.user.id);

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
