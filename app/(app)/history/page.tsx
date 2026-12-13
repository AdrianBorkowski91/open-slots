import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

export default function HistoryPage() {
  return (
    <TitlePageHeader
      title="Historia uczestnictwa"
      description="Przeglądaj historię swojego udziału w wydarzeniach."
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
