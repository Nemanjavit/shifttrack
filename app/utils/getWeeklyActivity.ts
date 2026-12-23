export interface ShiftType {
  date: string;
  minutes: number;
}

export interface DateSummary {
  day: string;
  minutes: number;
}

const addDays = (dateStr: string, numberOfDays: number) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  date.setDate(date.getDate() + numberOfDays);

  const nextYear = date.getFullYear();
  const nextMonth = String(date.getMonth() + 1).padStart(2, "0");
  const nextDay = String(date.getDate()).padStart(2, "0");

  return [nextYear, nextMonth, nextDay].join("-");
};

const getWeeklyActivity = (shifts: ShiftType[], startDate: string) => {
  if (!startDate) return;

  let weeklyActivity = [
    { day: "Mon", minutes: 0 },
    { day: "Tue", minutes: 0 },
    { day: "Wed", minutes: 0 },
    { day: "Thu", minutes: 0 },
    { day: "Fri", minutes: 0 },
    { day: "Sat", minutes: 0 },
    { day: "Sun", minutes: 0 },
  ];
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const workDates = new Map();
  let endDate = addDays(startDate, 7);

  const workWeek = shifts.filter(
    (shift) => shift.date >= startDate && shift.date < endDate,
  );

  weekDays.forEach((day, i) => {
    workDates.set(addDays(startDate, i), i);
  });

  shifts.forEach((element) => {
    let dayToUpdate = workDates.get(element.date);
    if (weeklyActivity[dayToUpdate]) {
      weeklyActivity[dayToUpdate].minutes += element.minutes;
    }
  });

  return weeklyActivity;
};

export default getWeeklyActivity;
