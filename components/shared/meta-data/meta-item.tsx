import React, { ReactElement } from "react";
import { LucideIcon } from "lucide-react/types";

export interface MetaItemProps {
  icon: LucideIcon;
  content: string | ReactElement;
}

export default function MetaItem({ icon: Icon, content }: MetaItemProps) {
  return (
    <div className={"flex gap-2 not-last:pr-4 not-first:pl-4"}>
      <Icon className={"size-4"} />
      {typeof content === "string" ? <span>{content}</span> : content}
    </div>
  );
}
