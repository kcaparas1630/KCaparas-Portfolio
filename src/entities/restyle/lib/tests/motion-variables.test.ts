import { removeMotionVariables } from "../motion-variables";

describe("a passed theme's variables without its motion", () => {
  it("keeps the colours and drops what the theme's motion sets", () => {
    expect(
      removeMotionVariables({
        "--color-sign-ink": "#1a1a2e",
        "--radius-control": "8px",
        "--motion-quick": "200ms",
        "--ease-arrive": "cubic-bezier(0.22, 1, 0.36, 1)",
        "--animate-field-shake": "field-shake var(--motion-shake) linear",
      }),
    ).toEqual({
      "--color-sign-ink": "#1a1a2e",
      "--radius-control": "8px",
    });
  });
});
