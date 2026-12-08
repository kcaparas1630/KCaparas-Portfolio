"use client";

import { useRouter } from "next/navigation";
import { themeHref } from "@/entities/restyle";
import { Button } from "@/shared/ui";

export function ResetThemeButton({ className }: { className?: string }) {
  const router = useRouter();

  return (
    <Button
      className={className}
      variant="quiet"
      onClick={() => {
        router.replace(themeHref(globalThis.location.href, undefined), {
          scroll: false,
        });
      }}
    >
      Back to Kent&apos;s design
    </Button>
  );
}
