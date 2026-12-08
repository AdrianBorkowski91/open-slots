import { ActionConfig } from "@/components/shared/event-card-list/event-card-action.config";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import EventCardDialog from "@/components/shared/event-card-list/event-card-dialog";

export type EventCardActionProps = ActionConfig & { id: string; title: string };

export default function EventCardAction(props: EventCardActionProps) {
  const { id, icon: Icon, label, variant, action } = props;

  if (action[0] === "href")
    return (
      <>
        <Button
          variant={variant}
          className={"cursor-pointer"}
          nativeButton={false}
          title={label}
          render={<Link href={action[1](id)} />}
        >
          <Icon className="size-4" />
          {label}
        </Button>
      </>
    );

  return <EventCardDialog {...props} />;
}
