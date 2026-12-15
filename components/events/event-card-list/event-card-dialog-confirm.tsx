"use client";

import { toast } from "sonner";
import type { ToastSuccess } from "@/components/events/event-card-list/event-card-action.config";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";

interface EventCardDialogConfirmProps {
  toastSuccess: ToastSuccess;
}
export default function EventCardDialogConfirm({
  toastSuccess,
}: EventCardDialogConfirmProps) {
  const handleConfirm = () => {
    toast.success(toastSuccess.title, {
      description: toastSuccess.message,
    });
  };

  return (
    <DialogClose
      render={
        <Button onClick={handleConfirm} type="button">
          Tak
        </Button>
      }
    />
  );
}
