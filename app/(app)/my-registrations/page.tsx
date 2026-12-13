import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

export default function MyRegistrationsPage() {
  return (
    <TitlePageHeader
      title="Moje zapisy"
      description="Sprawdź wydarzenia, na które jesteś zapisany."
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
