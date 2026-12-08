"use client";

import { useRef } from "react";
import {
  appliedTheme,
  LiveTokensTable,
  LowestContrastCard,
  savedRestyles,
  useChangeTheme,
  useLiveTokens,
  useThemeInUrl,
} from "@/entities/restyle";
import { ResetThemeButton } from "@/features/reset-theme";
import { RestyleForm } from "@/features/restyle";
import { ShareThemeButton } from "@/features/share-theme";
import { Accordion, AccordionItem, Button } from "@/shared/ui";
import styles from "./site-restyle.module.css";

const wholeSite = () => document.documentElement;

export function SiteRestyle() {
  const changeTheme = useChangeTheme();
  const theme = useThemeInUrl();
  const tokens = useLiveTokens(wholeSite);
  const formArea = useRef<HTMLDivElement>(null);

  return (
    <div className={styles.workspace} id="restyle-workspace">
      <div ref={formArea}>
        <RestyleForm
          label="Describe a look for this site"
          onApplied={(answer) => {
            changeTheme(appliedTheme(answer));
          }}
        />
        <div
          className={styles.saved}
          role="group"
          aria-labelledby="saved-restyles-label"
        >
          <span className={styles.savedLabel} id="saved-restyles-label">
            Or try a saved restyle, free:
          </span>
          {savedRestyles.map(({ name, theme: saved }) => (
            <Button
              key={name}
              variant="quiet"
              className={styles.savedButton}
              onClick={() => {
                changeTheme(saved);
              }}
            >
              {name}
            </Button>
          ))}
        </div>
      </div>
      <div className={styles.side}>
        <LowestContrastCard tokens={tokens} />
        {theme !== undefined && (
          <div className={styles.actions}>
            <p className={styles.applied}>
              The restyle lives in the address. Links on the site keep it, and
              your browser&apos;s back button undoes it.
            </p>
            <ShareThemeButton />
            <ResetThemeButton
              onReset={() => {
                formArea.current?.querySelector("textarea")?.focus();
              }}
            />
          </div>
        )}
      </div>
      <Accordion className={styles.tokens} headingLevel={2}>
        <AccordionItem
          value="tokens"
          title="Show the live tokens"
          classNames={{ content: styles.tokenPanel }}
        >
          <LiveTokensTable
            tokens={tokens}
            theme={theme}
            caption="Live tokens"
            defaultThemeName="Kent's design"
          />
        </AccordionItem>
      </Accordion>
    </div>
  );
}
