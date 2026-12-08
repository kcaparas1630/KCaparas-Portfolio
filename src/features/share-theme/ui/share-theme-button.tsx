"use client";

import { useState } from "react";
import { Button } from "@/shared/ui";
import styles from "./share-theme-button.module.css";

type Copying = "ready" | "copied" | "failed";

const statusLines: Record<Copying, string> = {
  ready: "",
  copied: "The link is on your clipboard.",
  failed: "The browser blocked copying. Copy the address bar to share.",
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
    <>
      <Button
        className={className}
        variant="quiet"
        onClick={() => void copyLink()}
      >
        {copying === "copied" ? "Link copied" : "Copy share link"}
      </Button>
      <span className={styles.status} role="status">
        {statusLines[copying]}
      </span>
    </>
  );
}
