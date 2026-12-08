import { decideRestyleStep } from "../restyle-step";
import type { ModelAnswer } from "../theme-model";

const secrets = { apiKey: "test-key", salt: "daily-salt" };

describe("the order of a restyle", () => {
  it("answers unavailable before checking the prompt when the model key or salt is missing", () => {
    expect(
      decideRestyleStep({
        stage: "asked",
        secrets: undefined,
        prompt: "",
      }),
    ).toEqual({ kind: "answer", answer: { kind: "unavailable" } });
  });

  it("answers an empty prompt before reserving a restyle", () => {
    expect(
      decideRestyleStep({ stage: "asked", secrets, prompt: "  " }),
    ).toEqual({ kind: "answer", answer: { kind: "prompt empty" } });
  });

  it("answers a prompt that is too long before reserving a restyle", () => {
    expect(
      decideRestyleStep({
        stage: "asked",
        secrets,
        prompt: "c".repeat(201),
      }),
    ).toEqual({
      kind: "answer",
      answer: { kind: "prompt too long", promptLength: 200 },
    });
  });

  it("reserves a restyle for an accepted prompt, without the spaces around it", () => {
    expect(
      decideRestyleStep({
        stage: "asked",
        secrets,
        prompt: " sunset colours ",
      }),
    ).toEqual({
      kind: "reserve",
      secrets,
      prompt: "sunset colours",
    });
  });

  it("answers limited without asking the model when the restyle limit refused the reservation", () => {
    expect(
      decideRestyleStep({
        stage: "reserved",
        secrets,
        prompt: "sunset colours",
        reservation: {
          kind: "limited",
          limitHit: "visitor",
          retryAt: "2026-12-09T00:00:00.000Z",
        },
      }),
    ).toEqual({
      kind: "answer",
      answer: {
        kind: "limited",
        limitHit: "visitor",
        retryAt: "2026-12-09T00:00:00.000Z",
      },
    });
  });

  it("answers unavailable without asking the model when the restyle could not be reserved", () => {
    expect(
      decideRestyleStep({
        stage: "reserved",
        secrets,
        prompt: "sunset colours",
        reservation: { kind: "not stored" },
      }),
    ).toEqual({ kind: "answer", answer: { kind: "unavailable" } });
  });

  it("asks the model only once the restyle limit has reserved a restyle", () => {
    expect(
      decideRestyleStep({
        stage: "reserved",
        secrets,
        prompt: "sunset colours",
        reservation: {
          kind: "reserved",
          restyleId: "restyle-1",
          restylesLeft: 2,
        },
      }),
    ).toEqual({
      kind: "ask the model",
      secrets,
      prompt: "sunset colours",
      restyleId: "restyle-1",
      restylesLeft: 2,
    });
  });

  it("records the model's restyle outcome on the reserved restyle once the model answers", () => {
    const answer: ModelAnswer = {
      kind: "refused",
      refusals: [{ field: "text.colour", reason: "must be #rrggbb" }],
    };

    expect(
      decideRestyleStep({
        stage: "answered",
        restyleId: "restyle-1",
        restylesLeft: 2,
        answer,
      }),
    ).toEqual({
      kind: "record the outcome",
      restyleId: "restyle-1",
      restylesLeft: 2,
      answer,
    });
  });

  it("gives the visitor the model's answer even when its restyle outcome could not be recorded, since the reservation already counted it", () => {
    expect(
      decideRestyleStep({
        stage: "recorded",
        stored: false,
        restylesLeft: 0,
        answer: { kind: "model error" },
      }),
    ).toEqual({
      kind: "answer",
      answer: { kind: "model error", restylesLeft: 0 },
    });
  });

  it("tells the visitor how many restyles they have left today with the model's answer", () => {
    expect(
      decideRestyleStep({
        stage: "recorded",
        stored: true,
        restylesLeft: 2,
        answer: { kind: "passed", theme: {}, variables: {} },
      }),
    ).toEqual({
      kind: "answer",
      answer: { kind: "passed", theme: {}, variables: {}, restylesLeft: 2 },
    });
  });

  it("gives a refused restyle back to the visitor once its refusal is recorded", () => {
    expect(
      decideRestyleStep({
        stage: "recorded",
        stored: true,
        restylesLeft: 1,
        answer: { kind: "refused", refusals: [] },
      }),
    ).toEqual({
      kind: "answer",
      answer: {
        kind: "refused",
        refusals: [],
        restylesLeft: 2,
        restyleGivenBack: true,
      },
    });
  });

  it("keeps a refused restyle counted when its refusal could not be recorded, since the reservation still counts it", () => {
    expect(
      decideRestyleStep({
        stage: "recorded",
        stored: false,
        restylesLeft: 1,
        answer: { kind: "refused", refusals: [] },
      }),
    ).toEqual({
      kind: "answer",
      answer: {
        kind: "refused",
        refusals: [],
        restylesLeft: 1,
        restyleGivenBack: false,
      },
    });
  });
});
