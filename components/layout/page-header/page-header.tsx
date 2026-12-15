import type { ReactNode } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils/initials";

interface PageHeaderProps {
  heading: ReactNode;
  children: ReactNode;
}

export default function PageHeader({ heading, children }: PageHeaderProps) {
  return (
    <div>
      <header
        className={
          "flex justify-between gap-6 w-full p-4 bg-purple-25 border-b-2 border-zinc-100"
        }
      >
        <div>{heading}</div>
        <Link href="/profile" aria-label="Przejdź do profilu">
          <Avatar className="grayscale" size={"lg"}>
            <AvatarImage
              src="https://github.com/pranathip.png"
              alt="@pranathip"
            />
            <AvatarFallback>{getInitials("Puszkin Białoruski")}</AvatarFallback>
          </Avatar>
        </Link>
      </header>
      <main className={"p-4"}>{children}</main>
    </div>
  );
}
