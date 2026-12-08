import { durationInSeconds } from "../duration-in-seconds";

describe("a motion duration read from a token", () => {
  it("reads a duration written in milliseconds", () => {
    expect(durationInSeconds("500ms")).toBe(0.5);
  });

  it("reads a duration written in seconds", () => {
    expect(durationInSeconds(".5s")).toBe(0.5);
  });
});
