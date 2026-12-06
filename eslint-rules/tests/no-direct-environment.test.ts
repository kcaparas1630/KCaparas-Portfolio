import { RuleTester } from "@typescript-eslint/rule-tester";
import { noDirectEnvironment } from "../no-direct-environment";

const ruleTester = new RuleTester();
const errors = [{ messageId: "directEnvironment" as const }];

ruleTester.run("no-direct-environment", noDirectEnvironment, {
  valid: [
    'import { environment } from "@/environment";\nenvironment.DATABASE_URL;',
    "process.exit(1);",
    "const settings = { env: 1 };\nsettings.env;",
    "const name = 'env';\nprocess[name];",
    "import.meta.dirname;",
    'import { argv } from "node:process";',
    'import process from "node:process";',
  ],
  invalid: [
    { code: "process.env.DATABASE_URL;", errors },
    { code: 'process["env"].DATABASE_URL;', errors },
    { code: "const { env } = process;", errors },
    { code: "import.meta.env.DATABASE_URL;", errors },
    { code: "const { env } = import.meta;", errors },
    { code: 'import { env } from "process";', errors },
    { code: 'import { env as settings } from "node:process";', errors },
    { code: 'import * as everything from "node:process";', errors },
    { code: 'export { env } from "node:process";', errors },
    { code: 'export * from "node:process";', errors },
  ],
});
