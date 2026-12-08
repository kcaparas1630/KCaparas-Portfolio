import { checkPrompt } from "../prompt";

describe("the restyle prompt", () => {
  it("refuses a prompt over 200 characters, naming the restyle limit", () => {
    expect(checkPrompt("a".repeat(201))).toEqual({
      kind: "prompt too long",
      promptLength: 200,
    });
  });

  it("refuses an empty prompt with a refusal naming the prompt", () => {
    expect(checkPrompt("  \n ")).toEqual({
      kind: "refused",
      refusals: [{ field: "prompt", reason: "is empty" }],
    });
  });

  it("treats a prompt that is not text as empty", () => {
    expect(checkPrompt({ text: "make it pink" })).toEqual({
      kind: "refused",
      refusals: [{ field: "prompt", reason: "is empty" }],
    });
  });

  it("counts a prompt's length without the spaces around it", () => {
    const prompt = "b".repeat(200);

    expect(checkPrompt(`   ${prompt}\n `)).toEqual({
      kind: "accepted",
      prompt,
    });
  });
});
