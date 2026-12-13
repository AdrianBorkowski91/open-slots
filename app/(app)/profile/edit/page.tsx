import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

export default function ProfileEditPage() {
  return (
    <TitlePageHeader
      title="Profil i ustawienia"
      description="Zarządzaj swoimi danymi i ustawieniami konta."
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
