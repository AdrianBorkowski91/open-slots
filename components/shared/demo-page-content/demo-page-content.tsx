import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DemoPageContent() {
  return (
    <div className="flex flex-col items-start gap-4">
      <p>
        To jest demonstracyjna wersja OpenSlots. Ta sekcja nie jest obecnie
        dostępna! 🚀
      </p>
      <Button
        variant={"purple"}
        render={<Link href="/" />}
        nativeButton={false}
      >
        Wróć do katalogu
      </Button>
    </div>
  );
}
