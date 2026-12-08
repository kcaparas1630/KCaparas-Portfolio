"use client";

import { useRef } from "react";
import {
  appliedTheme,
  LiveTokensTable,
  LowestContrastCard,
  useChangeTheme,
  useLiveTokens,
  useThemeInUrl,
} from "@/entities/restyle";
import { ResetThemeButton } from "@/features/reset-theme";
import { RestyleForm } from "@/features/restyle";
import { ShareThemeButton } from "@/features/share-theme";
import { Accordion, AccordionItem } from "@/shared/ui";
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
      </div>
      <div className={styles.side}>
        <LowestContrastCard tokens={tokens} />
        {theme !== undefined && (
          <div className={styles.actions}>
            <p className={styles.applied}>
              The restyle lives in the address. Links on the site keep it, and
              Back undoes it.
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
      <Accordion className={styles.tokens} headingLevel={3}>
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
