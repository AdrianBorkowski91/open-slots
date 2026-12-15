import type { ReactNode } from "react";
import PageHeader from "@/components/layout/page-header/page-header";

interface TitlePageHeaderProps {
  title: string;
  description: ReactNode;
  children: ReactNode;
}

export default function TitlePageHeader({
  title,
  description,
  children,
}: TitlePageHeaderProps) {
  return (
    <PageHeader
      heading={
        <>
          <h1 className="text-4xl font-extrabold pb-2">{title}</h1>
          <p className="text-zinc-600 text-lg">{description}</p>
        </>
      }
    >
      {children}
    </PageHeader>
  );
}
