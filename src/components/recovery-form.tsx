"use client";

import { useFormStatus } from "react-dom";
import { Button } from "~/components/ui/button";

export function RecoverySubmit({ update = false }: { update?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {update
        ? pending ? "Updating…" : "Update password"
        : pending ? "Sending…" : "Send reset link"}
    </Button>
  );
}
