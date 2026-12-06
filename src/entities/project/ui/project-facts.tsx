import styles from "./project-entry.module.css";

interface Properties {
  lastUpdated: Date;
  latestRelease?: string | undefined;
}

const DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function ProjectFacts({ lastUpdated, latestRelease }: Properties) {
  return (
    <dl className={styles.facts}>
      <div>
        <dt>Last updated</dt>
        <dd>
          <time dateTime={lastUpdated.toISOString()}>
            {DATE.format(lastUpdated)}
          </time>
        </dd>
      </div>
      {latestRelease && (
        <div>
          <dt>Latest release</dt>
          <dd>{latestRelease}</dd>
        </div>
      )}
    </dl>
  );
}
