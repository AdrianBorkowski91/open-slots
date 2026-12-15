import { findPublishedEvents } from "@/lib/data/events/repository";
import { mapToEventCard } from "@/lib/data/events/mapper";

export async function getPublishedEvents(useId: string) {
  "use cache";

  const events = await findPublishedEvents(useId);
  return events.map(mapToEventCard);
}
