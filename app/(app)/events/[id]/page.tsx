import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

interface EventsPageProps {
  searchParams: Promise<{ title?: string | string[] }>;
}

export default function EventDetailsPage({ searchParams }: EventsPageProps) {
  return (
    <Suspense fallback={<div>Ładowanie wydarzenia...</div>}>
      <EventDetailsPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function EventDetailsPageContent({ searchParams }: EventsPageProps) {
  const { title } = await searchParams;

  const eventTitle = typeof title === "string" ? title : "Szczegóły wydarzenia";

  return (
    <TitlePageHeader
      title={eventTitle}
      description={
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-purple-900"
        >
          <ArrowLeft className="size-3.5" />
          Katalog wydarzeń
        </Link>
      }
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
