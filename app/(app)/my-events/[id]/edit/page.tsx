import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

export default function EditEventPage() {
  return (
    <TitlePageHeader
      title="Edytuj wydarzenie"
      description="Zaktualizuj informacje o wydarzeniu i ustawienia uczestnictwa."
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
