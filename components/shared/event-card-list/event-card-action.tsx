import { ActionConfig } from "@/components/shared/event-card-list/event-card-actions.config";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type EventCardActionProps = ActionConfig & { id: string };

export default function EventCardAction({
  id,
  icon: Icon,
  label,
  variant,
  action,
}: EventCardActionProps) {
  return (
    <Button
      variant={variant}
      className={"cursor-pointer"}
      nativeButton={action[0] !== "href"}
      title={label}
      render={action[0] === "href" ? <Link href={action[1](id)} /> : undefined}
    >
      <Icon className="size-4" />
      {label}
    </Button>
  );
}
