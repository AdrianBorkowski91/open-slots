import DemoPageContent from "@/components/shared/demo-page-content/demo-page-content";
import TitlePageHeader from "@/components/layout/page-header/title-page-header";

export default function ProfileEditPage() {
  return (
    <TitlePageHeader
      title="Edytuj profil"
      description="Zaktualizuj swoje dane osobowe i informacje profilowe."
    >
      <DemoPageContent />
    </TitlePageHeader>
  );
}
