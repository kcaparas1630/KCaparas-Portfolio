"use client";

import { useState } from "react";
import { Button } from "@/shared/ui";

type Copying = "ready" | "copied" | "failed";

const buttonNames: Record<Copying, string> = {
  ready: "Copy share link",
  copied: "Link copied",
  failed: "Copy the address bar instead",
};

export function ShareThemeButton({ className }: { className?: string }) {
  const [copying, setCopying] = useState<Copying>("ready");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(globalThis.location.href);
      setCopying("copied");
    } catch {
      setCopying("failed");
    }
  }

  return (
    <Button
      className={className}
      variant="quiet"
      onClick={() => void copyLink()}
      onBlur={() => {
        setCopying("ready");
      }}
    >
      <span aria-live="polite">{buttonNames[copying]}</span>
    </Button>
  );
}
