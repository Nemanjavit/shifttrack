import getWeeklyActivity, { ShiftType, DateSummary } from "./getWeeklyActivity";

interface TestCaseType {
  description: string;
  input: InputType;
  expected: DateSummary[];
}

interface InputType {
  shifts: ShiftType[];
  startDate: string;
}

const testCases: TestCaseType[] = [
  {
    description: "Empty shifts array",
    input: {
      shifts: [],
      startDate: "2026-12-28",
    },
    expected: [
      { day: "Mon", minutes: 0 },
      { day: "Tue", minutes: 0 },
      { day: "Wed", minutes: 0 },
      { day: "Thu", minutes: 0 },
      { day: "Fri", minutes: 0 },
      { day: "Sat", minutes: 0 },
      { day: "Sun", minutes: 0 },
    ],
  },
  {
    description: "Regular working week",
    input: {
      shifts: [
        { date: "2026-12-07", minutes: 480 },
        { date: "2026-12-08", minutes: 450 },
        { date: "2026-12-09", minutes: 465 },
        { date: "2026-12-10", minutes: 480 },
        { date: "2026-12-11", minutes: 420 },
      ],
      startDate: "2026-12-07",
    },
    expected: [
      { day: "Mon", minutes: 480 },
      { day: "Tue", minutes: 450 },
      { day: "Wed", minutes: 465 },
      { day: "Thu", minutes: 480 },
      { day: "Fri", minutes: 420 },
      { day: "Sat", minutes: 0 },
      { day: "Sun", minutes: 0 },
    ],
  },
  {
    description: "Missing weekdays",
    input: {
      shifts: [
        { date: "2026-12-07", minutes: 480 },
        { date: "2026-12-08", minutes: 450 },
        { date: "2026-12-10", minutes: 480 },
        { date: "2026-12-11", minutes: 420 },
      ],
      startDate: "2026-12-07",
    },
    expected: [
      { day: "Mon", minutes: 480 },
      { day: "Tue", minutes: 450 },
      { day: "Wed", minutes: 0 },
      { day: "Thu", minutes: 480 },
      { day: "Fri", minutes: 420 },
      { day: "Sat", minutes: 0 },
      { day: "Sun", minutes: 0 },
    ],
  },
  {
    description: "Unsorted shifts",
    input: {
      shifts: [
        { date: "2026-12-07", minutes: 480 },
        { date: "2026-12-09", minutes: 450 },
        { date: "2026-12-08", minutes: 465 },
        { date: "2026-12-11", minutes: 480 },
        { date: "2026-12-10", minutes: 420 },
      ],
      startDate: "2026-12-07",
    },
    expected: [
      { day: "Mon", minutes: 480 },
      { day: "Tue", minutes: 465 },
      { day: "Wed", minutes: 450 },
      { day: "Thu", minutes: 420 },
      { day: "Fri", minutes: 480 },
      { day: "Sat", minutes: 0 },
      { day: "Sun", minutes: 0 },
    ],
  },
  {
    description: "Multiple shifts on the same day",
    input: {
      shifts: [
        { date: "2026-12-07", minutes: 480 },
        { date: "2026-12-08", minutes: 450 },
        { date: "2026-12-07", minutes: 20 },
        { date: "2026-12-09", minutes: 465 },
        { date: "2026-12-10", minutes: 480 },
        { date: "2026-12-11", minutes: 420 },
      ],
      startDate: "2026-12-07",
    },
    expected: [
      { day: "Mon", minutes: 500 },
      { day: "Tue", minutes: 450 },
      { day: "Wed", minutes: 465 },
      { day: "Thu", minutes: 480 },
      { day: "Fri", minutes: 420 },
      { day: "Sat", minutes: 0 },
      { day: "Sun", minutes: 0 },
    ],
  },
  {
    description: "Shifts outside the selected week",
    input: {
      shifts: [
        { date: "2026-12-07", minutes: 480 },
        { date: "2026-12-08", minutes: 450 },
        { date: "2026-12-09", minutes: 465 },
        { date: "2026-12-10", minutes: 480 },
        { date: "2026-12-11", minutes: 420 },
        { date: "2026-12-17", minutes: 20 },
      ],
      startDate: "2026-12-07",
    },
    expected: [
      { day: "Mon", minutes: 480 },
      { day: "Tue", minutes: 450 },
      { day: "Wed", minutes: 465 },
      { day: "Thu", minutes: 480 },
      { day: "Fri", minutes: 420 },
      { day: "Sat", minutes: 0 },
      { day: "Sun", minutes: 0 },
    ],
  },
  {
    description: "Week crossing into another year",
    input: {
      shifts: [
        { date: "2026-12-28", minutes: 480 },
        { date: "2026-12-29", minutes: 450 },
        { date: "2026-12-30", minutes: 465 },
        { date: "2026-12-31", minutes: 480 },
        { date: "2027-01-01", minutes: 420 },
        { date: "2027-01-02", minutes: 20 },
        { date: "2027-01-03", minutes: 20 },
      ],
      startDate: "2026-12-28",
    },
    expected: [
      { day: "Mon", minutes: 480 },
      { day: "Tue", minutes: 450 },
      { day: "Wed", minutes: 465 },
      { day: "Thu", minutes: 480 },
      { day: "Fri", minutes: 420 },
      { day: "Sat", minutes: 20 },
      { day: "Sun", minutes: 20 },
    ],
  },
];

describe("getWeeklyActivity", () => {
  test.each(testCases)("$description", ({ input, expected }) => {
    const result = getWeeklyActivity(input.shifts, input.startDate);
    expect(result).toEqual(expected);
  });

  test("does not mutate the original shifts array", () => {
    const shifts = [
      { date: "2026-12-07", minutes: 480 },
      { date: "2026-12-10", minutes: 450 },
      { date: "2026-12-09", minutes: 465 },
      { date: "2026-12-08", minutes: 480 },
      { date: "2026-12-11", minutes: 420 },
    ];
    const originalShifts = shifts.map((shift) => ({ ...shift }));

    getWeeklyActivity(shifts, "2026-12-07");

    expect(shifts).toEqual(originalShifts);
  });
});
