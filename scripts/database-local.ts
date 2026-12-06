import { spawnSync } from "node:child_process";

const LOCAL_URL = "postgres://postgres:postgres@127.0.0.1:5433/portfolio";

function run(
  command: string,
  arguments_: string[],
  environment: Record<string, string> = {},
) {
  const result = spawnSync(command, arguments_, {
    stdio: "inherit",
    env: { ...process.env, ...environment },
  });
  if (result.error) throw result.error;

  return result.status ?? 1;
}

const started = run("docker", [
  "compose",
  "up",
  "--detach",
  "--wait",
  "postgres",
]);
if (started !== 0) {
  console.error("\nCould not start the database. Is Docker Desktop running?");
  process.exit(started);
}

const migrated = run("bun", ["x", "drizzle-kit", "migrate"], {
  DATABASE_URL: LOCAL_URL,
  DATABASE_MIGRATION_URL: LOCAL_URL,
});
if (migrated !== 0) process.exit(migrated);

console.log(`\nLocal database ready: ${LOCAL_URL}`);
