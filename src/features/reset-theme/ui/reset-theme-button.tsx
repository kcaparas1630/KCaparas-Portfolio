"use client";

import { themeParameter, useChangeTheme } from "@/entities/restyle";
import { announce } from "@/shared/lib/announce";
import { Button } from "@/shared/ui";

const framesToWait = 120;

function afterThemeLeavesAddress(then: () => void, framesLeft = framesToWait) {
  requestAnimationFrame(() => {
    const stillThemed = new URLSearchParams(globalThis.location.search).has(
      themeParameter,
    );

    if (stillThemed && framesLeft > 0) {
      afterThemeLeavesAddress(then, framesLeft - 1);

      return;
    }

    requestAnimationFrame(then);
  });
}

interface Properties {
  className?: string | undefined;
  onReset?: (() => void) | undefined;
}

export function ResetThemeButton({ className, onReset }: Properties) {
  const changeTheme = useChangeTheme();

  return (
    <Button
      className={className}
      variant="quiet"
      onClick={() => {
        changeTheme(undefined);
        afterThemeLeavesAddress(() => {
          onReset?.();
          announce("Back to Kent's design.");
        });
      }}
    >
      Back to Kent&apos;s design
    </Button>
  );
}
