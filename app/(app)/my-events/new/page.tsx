import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

export default function NewEventPage() {
  return (
    <TitlePageHeader
      title="Utwórz wydarzenie"
      description="Zaplanuj nowe wydarzenie i skonfiguruj zasady uczestnictwa."
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
