"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  applyThemeVariables,
  appliedTheme,
  LiveTokensTable,
  LowestContrastCard,
  removeMotionVariables,
  useLiveTokens,
  type AppliedRestyleAnswer,
} from "@/entities/restyle";
import { RestyleForm } from "@/features/restyle";
import { announce } from "@/shared/lib/announce";
import { usePrefersReducedMotion } from "@/shared/lib/reduced-motion";
import {
  Accordion,
  AccordionItem,
  Button,
  Checkbox,
  Field,
  List,
  ListRow,
  Switch,
  TextInput,
  TextLink,
} from "@/shared/ui";
import styles from "./restyle-demo.module.css";

export function RestyleDemo() {
  const [applied, setApplied] = useState<AppliedRestyleAnswer | undefined>();
  const prefersReducedMotion = usePrefersReducedMotion();
  const demo = useRef<HTMLDivElement>(null);
  const formArea = useRef<HTMLDivElement>(null);
  const demoScope = useCallback(() => demo.current, []);
  const tokens = useLiveTokens(demoScope);
  const variables = useMemo(() => {
    if (applied === undefined) return undefined;

    return prefersReducedMotion
      ? removeMotionVariables(applied.variables)
      : applied.variables;
  }, [applied, prefersReducedMotion]);

  useEffect(() => {
    const element = demo.current;

    if (element === null || variables === undefined) return;

    return applyThemeVariables(element, variables);
  }, [variables]);

  return (
    <section
      className={styles.section}
      id="restyle-demo"
      aria-labelledby="demo-title"
    >
      <h2 className={styles.title} id="demo-title">
        Restyle the components
      </h2>
      <p className={styles.intro}>
        The same restyle as the restyle page, here only on the bottega-ui
        components below. It counts toward the same daily limits and the same{" "}
        <TextLink href="/restyle#evaluation">evaluation panel</TextLink>. A demo
        restyle stays on this page and is not saved in the address.
      </p>
      <div className={styles.workspace}>
        <div ref={formArea}>
          <RestyleForm
            label="Describe a look for these components"
            onApplied={(answer) => {
              setApplied(answer);
              if (globalThis.matchMedia("(max-width: 900px)").matches) {
                demo.current?.scrollIntoView({
                  behavior: prefersReducedMotion ? "auto" : "smooth",
                  block: "start",
                });
              }
            }}
          />
        </div>
        <div className={styles.side}>
          <LowestContrastCard tokens={tokens} within="components" />
          {applied !== undefined && (
            <Button
              className={styles.reset}
              variant="quiet"
              onClick={() => {
                setApplied(undefined);
                formArea.current?.querySelector("textarea")?.focus();
                announce("The demo is back to the page's theme.");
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
      <Accordion className={styles.tokens} headingLevel={3}>
        <AccordionItem
          value="tokens"
          title="Show the live tokens in the demo"
          classNames={{ content: styles.tokenPanel }}
        >
          <LiveTokensTable
            tokens={tokens}
            theme={applied === undefined ? undefined : appliedTheme(applied)}
            caption="Live tokens in the demo"
            defaultThemeName="The page's theme"
          />
        </AccordionItem>
      </Accordion>
    </section>
  );
}
