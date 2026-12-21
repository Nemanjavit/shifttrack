import formatDuration from "./formatDuration";

test("formats 0 as 0h", () => {
  expect(formatDuration(0)).toBe("0h");
});

test("formats 1 as 1m", () => {
  expect(formatDuration(1)).toBe("1m");
});

test("formats 59 as 59m", () => {
  expect(formatDuration(59)).toBe("59m");
});

test("formats 60 as 1h", () => {
  expect(formatDuration(60)).toBe("1h");
});

test("formats 61 as 1h 1m", () => {
  expect(formatDuration(61)).toBe("1h 1m");
});

test("formats 90 as 1h 30m", () => {
  expect(formatDuration(90)).toBe("1h 30m");
});

test("formats 4800 as 80h", () => {
  expect(formatDuration(4800)).toBe("80h");
});
