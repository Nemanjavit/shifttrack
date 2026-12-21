interface ShiftType {
  date: string;
  minutes: number;
}

interface DateSummary {
  day: string;
  minutes: number;
}

const weeklyShifts = [
  { date: "2026-12-07", minutes: 480 },
  { date: "2026-12-07", minutes: 20 },
  { date: "2026-12-08", minutes: 450 },
  { date: "2026-12-09", minutes: 465 },
  { date: "2026-12-10", minutes: 480 },
  { date: "2026-12-11", minutes: 420 },
];

const addSevenDays = (dateStr: string) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  date.setDate(date.getDate() + 7);

  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, "0");
  const nextDay = String(date.getDate()).padStart(2, "0");

  return [nextYear, nextMonth, nextDay].join("-");
};

const getWeeklyActivity = (shifts: ShiftType[], starDate: string) => {
  let weeklyActivity = [
    { day: "Mon", minutes: 0 },
    { day: "Tue", minutes: 0 },
    { day: "Wed", minutes: 0 },
    { day: "Thu", minutes: 0 },
    { day: "Fri", minutes: 0 },
    { day: "Sat", minutes: 0 },
    { day: "Sun", minutes: 0 },
  ];

  let prevDate = "";
  let day = 0;
  let endDate = addSevenDays(starDate);

  const workWeek = shifts
    .filter((shift) => shift.date >= starDate && shift.date <= endDate)
    .forEach((weekday) => {
      if (prevDate === weekday.date) {
        weeklyActivity[day - 1].minutes += weekday.minutes;
        day -= 1;
      } else {
        weeklyActivity[day].minutes += weekday.minutes;
      }

      prevDate = weekday.date;
      day++;
    });
  return weeklyActivity;
};
