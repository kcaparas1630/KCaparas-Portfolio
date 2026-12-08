"use client";

import type { Theme } from "bottega-ui/tokens";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  TextContrast,
  ThemeTokens,
  useLiveTokens,
  visitorThemeVariables,
} from "@/entities/restyle";
import { RestyleForm } from "@/features/restyle";
import { usePrefersReducedMotion } from "@/shared/lib/reduced-motion";
import {
  Button,
  Checkbox,
  Field,
  List,
  ListRow,
  Switch,
  TextInput,
} from "@/shared/ui";
import styles from "./restyle-demo.module.css";

export function RestyleDemo() {
  const [theme, setTheme] = useState<Theme | undefined>();
  const prefersReducedMotion = usePrefersReducedMotion();
  const demo = useRef<HTMLDivElement>(null);
  const demoScope = useCallback(() => demo.current, []);
  const tokens = useLiveTokens(demoScope);
  const variables = useMemo(
    () =>
      theme === undefined
        ? undefined
        : visitorThemeVariables(theme, { prefersReducedMotion }),
    [theme, prefersReducedMotion],
  );

  useEffect(() => {
    const element = demo.current;

    if (element === null || variables === undefined) return;

    const names = Object.keys(variables);

    for (const [name, setting] of Object.entries(variables)) {
      element.style.setProperty(name, setting);
    }

    return () => {
      for (const name of names) element.style.removeProperty(name);
    };
  }, [variables]);

  return (
    <section className={styles.section} aria-labelledby="demo-title">
      <h2 className={styles.title} id="demo-title">
        Restyle the components
      </h2>
      <p className={styles.intro}>
        The same restyle as the home page, here limited to the bottega-ui
        components in the panel below. It counts toward the same limits and the
        same evaluation panel.
      </p>
      <div className={styles.workspace}>
        <RestyleForm
          label="Describe a look for these components"
          onPassed={setTheme}
        />
        <div className={styles.side}>
          <TextContrast tokens={tokens} />
          {theme !== undefined && (
            <Button
              className={styles.reset}
              variant="quiet"
              onClick={() => {
                setTheme(undefined);
              }}
            >
              Reset the demo
            </Button>
          )}
        </div>
      </div>
      <div className={styles.demo} ref={demo}>
        <div className={styles.panel}>
          <Field label="Station" help="Where the trip starts.">
            <TextInput name="station" defaultValue="Waterfront" />
          </Field>
          <Checkbox label="Step-free access" defaultChecked />
          <Switch label="Quiet carriage" defaultChecked />
          <div className={styles.buttons}>
            <Button variant="primary" forward>
              Book a seat
            </Button>
            <Button variant="quiet">Save for later</Button>
            <Button variant="destructive">Cancel trip</Button>
          </div>
        </div>
        <List label="Departures" empty="No departures." className={styles.list}>
          <ListRow title="Expo Line" detail="Platform 1" value="09:12" />
          <ListRow title="Canada Line" detail="Platform 2" value="09:20" />
        </List>
      </div>
      <ThemeTokens
        tokens={tokens}
        theme={theme}
        caption="Live tokens in the demo"
        houseName="The page's theme"
      />
    </section>
  );
}
