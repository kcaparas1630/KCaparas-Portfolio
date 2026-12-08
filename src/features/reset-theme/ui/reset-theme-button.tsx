"use client";

import { useReplaceTheme } from "@/entities/restyle";
import { Button } from "@/shared/ui";

export function ResetThemeButton({ className }: { className?: string }) {
  const replaceTheme = useReplaceTheme();

  return (
    <Button
      className={className}
      variant="quiet"
      onClick={() => {
        replaceTheme(undefined);
      }}
    >
      Back to Kent&apos;s design
    </Button>
  );
}
