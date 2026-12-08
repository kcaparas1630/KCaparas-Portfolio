import { buildRestyleEvaluation } from "../restyle-evaluation";

describe("the evaluation panel", () => {
  it("counts every restyle outcome, including ones that never happened", () => {
    const evaluation = buildRestyleEvaluation(
      [
        { outcome: "passed", count: 7 },
        { outcome: "model error", count: 1 },
      ],
      [],
    );

    expect(evaluation.counts).toEqual({
      passed: 7,
      fixed: 0,
      refused: 0,
      "model error": 1,
    });
  });

  it("groups refusals by field and reason, most frequent first", () => {
    const evaluation = buildRestyleEvaluation(
      [{ outcome: "refused", count: 6 }],
      [
        {
          field: "border.radius",
          reason: "must be a whole number from 0 to 12",
          count: 1,
        },
        {
          field: "text.colour",
          reason: "must be a colour written as #rrggbb",
          count: 5,
        },
      ],
    );

    expect(evaluation.refusals).toEqual([
      {
        field: "text.colour",
        reason: "must be a colour written as #rrggbb",
        count: 5,
      },
      {
        field: "border.radius",
        reason: "must be a whole number from 0 to 12",
        count: 1,
      },
    ]);
  });

  it("lists refusals counted equally in alphabetical order", () => {
    const evaluation = buildRestyleEvaluation(
      [{ outcome: "refused", count: 2 }],
      [
        { field: "motion", reason: "must be default or reduced", count: 1 },
        { field: "border.radius", reason: "must be a whole number", count: 1 },
      ],
    );

    expect(
      evaluation.refusals.map(
        (refusal) => `${refusal.field} ${refusal.reason}`,
      ),
    ).toEqual([
      "border.radius must be a whole number",
      "motion must be default or reduced",
    ]);
  });
});
