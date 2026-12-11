import React, { ReactElement } from "react";
import { LucideIcon } from "lucide-react/types";

export interface MetaItemProps {
  icon: LucideIcon;
  content: string | ReactElement;
}

export default function MetaItem({ icon: Icon, content }: MetaItemProps) {
  return (
    <div className="flex gap-2 my-1 xl:my-0 xl:px-4 first:pl-0 last:pr-0">
      <Icon className={"size-4"} />
      {typeof content === "string" ? <span>{content}</span> : content}
    </div>
  );
}
