import { hashVisitor, readVisitorAddress } from "../visitor";

describe("the visitor", () => {
  it("is known by the first address the proxy forwarded", () => {
    const headers = new Headers({
      "x-forwarded-for": "203.0.113.7, 10.0.0.2",
      "x-real-ip": "10.0.0.2",
    });

    expect(readVisitorAddress(headers)).toBe("203.0.113.7");
  });

  it("is known by the real address when no proxy forwarded one", () => {
    const headers = new Headers({ "x-real-ip": "198.51.100.4" });

    expect(readVisitorAddress(headers)).toBe("198.51.100.4");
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
