import formatDuration from "./formatDuration";

describe("test time converting from minutes to h and min", () => {
  test.each([
    [0, "0h"],
    [1, "1m"],
    [59, "59m"],
    [60, "1h"],
    [61, "1h 1m"],
    [90, "1h 30m"],
    [120, "2h"],
    [5800, "96h 40m"],
  ])("formats %i minutes as %s", (minutes, expected) => {
    expect(formatDuration(minutes)).toBe(expected);
  });
});
