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

const getWeeklyActivity = (
  shifts: ShiftType[],
  startDate: string,
): DateSummary[] => {
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const workDates = new Map<string, number>();

  const weeklyActivity = weekDays.map((weekDay) => {
    return { day: weekDay, minutes: 0 };
  });

  if (!startDate) return weeklyActivity;

  weekDays.forEach((day, i) => {
    workDates.set(addDays(startDate, i), i);
  });

  shifts.forEach((element) => {
    const dayToUpdate = workDates.get(element.date);

    if (dayToUpdate !== undefined && weeklyActivity[dayToUpdate]) {
      weeklyActivity[dayToUpdate].minutes += element.minutes;
    }
  });

  return weeklyActivity;
};

export default getWeeklyActivity;
