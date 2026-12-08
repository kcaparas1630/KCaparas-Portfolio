import { hashVisitor, readVisitorAddress } from "../visitor";

describe("the visitor", () => {
  it("is known by the real address Vercel sets, since a client cannot forge it", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.7, 198.51.100.4",
      "x-real-ip": "198.51.100.4",
    });

    expect(readVisitorAddress(headers)).toBe("198.51.100.4");
  });

  it("is known by the last forwarded address without a real address, since the nearest proxy appended it and a client can forge the first", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.7, 198.51.100.4",
    });

    expect(readVisitorAddress(headers)).toBe("198.51.100.4");
  });

  it("is known by an empty address when no proxy named one, so every unknown visitor shares one allowance", () => {
    expect(readVisitorAddress(new Headers())).toBe("");
  });

  it("is stored as a hash of the salt, the UTC date and the address", () => {
    expect(
      hashVisitor({
        salt: "daily-salt",
        now: new Date("2026-12-08T23:59:00Z"),
        address: "203.0.113.7",
      }),
    ).toBe("ec20e6f3e621f622d4e6006dcfb23e5c8a4b8ec8e84b94935b8639242c6537b8");
  });
});
