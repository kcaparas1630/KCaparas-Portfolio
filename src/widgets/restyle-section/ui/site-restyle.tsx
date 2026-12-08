"use client";

import {
  appliedTheme,
  TextContrast,
  LiveTokensTable,
  useLiveTokens,
  useReplaceTheme,
  useThemeInUrl,
} from "@/entities/restyle";
import { ResetThemeButton } from "@/features/reset-theme";
import { RestyleForm } from "@/features/restyle";
import { ShareThemeButton } from "@/features/share-theme";
import styles from "./restyle-section.module.css";

const wholeSite = () => document.documentElement;

export function SiteRestyle() {
  const replaceTheme = useReplaceTheme();
  const theme = useThemeInUrl();
  const tokens = useLiveTokens(wholeSite);

  return (
    <div className={styles.workspace}>
      <RestyleForm
        label="Describe a look for this site"
        onApplied={(answer) => {
          replaceTheme(appliedTheme(answer));
        }}
      />
      <div className={styles.side}>
        <TextContrast tokens={tokens} />
        {theme !== undefined && (
          <div className={styles.actions}>
            <p className={styles.applied}>
              This restyle is in the address, and links on the site keep it.
            </p>
            <ShareThemeButton />
            <ResetThemeButton />
          </div>
        )}
      </div>
      <div className={styles.tokens}>
        <LiveTokensTable
          tokens={tokens}
          theme={theme}
          caption="Live tokens"
          defaultThemeName="Kent's design"
        />
      </div>
    </div>
  );
}
