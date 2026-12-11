"use client";

import { toast } from "sonner";
import type { ToastSuccess } from "@/components/events/event-card-list/event-card-action.config";
import { Button } from "@/components/ui/button";

interface EventCardDialogConfirmProps {
  toastSuccess: ToastSuccess;
}
export default function EventCardDialogConfirm({
  toastSuccess,
}: EventCardDialogConfirmProps) {
  const handleConfirm = async () => {
    toast.success(toastSuccess.title, {
      description: toastSuccess.message,
    });
  };

  return (
    <Button onClick={handleConfirm} type="button">
      Tak
    </Button>
  );
}
