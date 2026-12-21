import DashboardHeader from "./components/dashboard/DashboardHeader";
import PayPeriodProgress from "./components/dashboard/PayPeriodProgress";
import PayPeriodSelector from "./components/dashboard/PayPeriodSelector";
import StatGrid from "./components/dashboard/StatGrid";

export default function Home() {
  //this is created just for testing purposes, it will be replaced once we are able to get data from db
  const minutesWorked = 3840;
  const targetMinutes = 4800;

  const weeklyShifts = [
    { date: "2026-12-07", minutes: 480 },
    { date: "2026-12-08", minutes: 450 },
    { date: "2026-12-09", minutes: 465 },
    { date: "2026-12-10", minutes: 480 },
    { date: "2026-12-11", minutes: 420 },
  ];

  return (
    <div className="flex flex-col gap-4">
      <DashboardHeader />
      <PayPeriodSelector />
      <StatGrid targetMinutes={targetMinutes} minutesWorked={minutesWorked} />
      <PayPeriodProgress
        minutesWorked={minutesWorked}
        targetMinutes={targetMinutes}
      />
    </div>
  );
}
