import path from "node:path";
import { RuleTester } from "@typescript-eslint/rule-tester";
import { noAvoidedGlossaryWords } from "../no-avoided-glossary-words";

const root = path.resolve("src/core");
const options: [{ terms: string[] }] = [
  { terms: ["transaction", "receipt id", "sku"] },
];
const filename = path.join(root, "spending", "spending.ts");

const ruleTester = new RuleTester();

ruleTester.run("no-avoided-glossary-words", noAvoidedGlossaryWords, {
  valid: [
    { code: "const lineItem = 1;", filename, options },
    { code: "function sumAmounts(amounts: number[]) {}", filename, options },
    { code: "const transactional = true;", filename, options },
    { code: "const receipt = { identifier: 1 };", filename, options },
    {
      code: 'import { transactionLimit } from "a-library";',
      filename,
      options,
    },
    { code: "library.transactions.total();", filename, options },
  ],
  invalid: [
    {
      code: "function sumTransactions() {}",
      filename,
      options,
      errors: [
        {
          messageId: "avoidedWord",
          data: { name: "sumTransactions", term: "transaction" },
        },
      ],
    },
    {
      code: "const receiptId = 1;",
      filename,
      options,
      errors: [
        {
          messageId: "avoidedWord",
          data: { name: "receiptId", term: "receipt id" },
        },
      ],
    },
    {
      code: "const RECEIPT_ID = 1;",
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: "const itemSKUCode = 1;",
      filename,
      options,
      errors: [
        {
          messageId: "avoidedWord",
          data: { name: "itemSKUCode", term: "sku" },
        },
      ],
    },
    {
      code: "class TransactionSummary {}",
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: "interface Purchase { transaction: number }",
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: "type Transaction = number;",
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: "const purchase = { transaction: 1 };",
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: "function total(transaction: number) {}",
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: 'import { limit as transactionLimit } from "a-library";',
      filename,
      options,
      errors: [{ messageId: "avoidedWord" }],
    },
    {
      code: "const total = 1;",
      filename: path.join(root, "transactions", "total.ts"),
      options,
      errors: [
        {
          messageId: "avoidedWord",
          data: { name: "transactions", term: "transaction" },
        },
      ],
    },
  ],
});
