import type { Theme } from "bottega-ui/tokens";
import { Table, TableBody, TableRow } from "@/shared/ui";
import { plainFieldName } from "../lib/field-names";
import { themeTokens, type LiveTokens } from "../model/use-live-tokens";
import styles from "./live-tokens-table.module.css";

const columns = [
  { id: "field", label: "Theme field" },
  { id: "variable", label: "Site variable" },
  { id: "value", label: "Value now" },
];

function firstFamily(stack: string): string {
  return (stack.split(",")[0] ?? stack).replaceAll('"', "").trim();
}

interface Properties {
  tokens: LiveTokens;
  theme: Theme | undefined;
  caption: string;
  defaultThemeName: string;
}

export function LiveTokensTable({
  tokens,
  theme,
  caption,
  defaultThemeName,
}: Properties) {
  return (
    <Table
      caption={caption}
      description={
        theme === undefined
          ? `${defaultThemeName}, read from the page.`
          : "The restyle, read from the page. The variable names come from Kent's design; the values are the restyle's."
      }
      columns={columns}
    >
      <TableBody>
        {themeTokens.map(({ field, variable, kind }) => {
          const value = tokens[variable] ?? "";

          return (
            <TableRow
              key={field}
              cells={{
                field: (
                  <span className={styles.field}>
                    {plainFieldName(field)}
                    <span className={styles.code}>{field}</span>
                  </span>
                ),
                variable: <span className={styles.variable}>{variable}</span>,
                value: (
                  <span className={styles.value}>
                    {kind === "colour" && value !== "" && (
                      <span
                        className={styles.swatch}
                        style={{ background: value }}
                        aria-hidden="true"
                      />
                    )}
                    {kind === "font" ? firstFamily(value) : value}
                  </span>
                ),
              }}
            />
          );
        })}
        <TableRow
          cells={{
            field: <span className={styles.field}>motion</span>,
            variable: <span className={styles.variable}>--motion-*</span>,
            value: theme?.motion ?? "default",
          }}
        />
      </TableBody>
    </Table>
  );
}
