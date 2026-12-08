import type { EventCardActionProps } from "@/components/shared/event-card-list/event-card-action";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import EventCardDialogConfirm from "@/components/shared/event-card-list/event-card-dialog-confirm";

export default function EventCardDialog({
  title,
  icon: Icon,
  label,
  variant,
  dialog,
  toastSuccess,
}: EventCardActionProps) {
  if (!dialog) return null;

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant={variant} className={"cursor-pointer"} title={label}>
            <Icon className="size-4" />
            {label}
          </Button>
        }
      />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{dialog.title}</DialogTitle>
          <DialogDescription>{dialog.message(title)}</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <div className="grid flex-1 gap-2"></div>
        </div>
        <DialogFooter className="sm:justify-start">
          <DialogClose
            render={
              <Button variant="outline" type="button">
                Nie
              </Button>
            }
          />
          <EventCardDialogConfirm toastSuccess={toastSuccess} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
