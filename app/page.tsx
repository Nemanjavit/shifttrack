import DashboardHeader from "./components/dashboard/DashboardHeader";
import PayPeriodProgress from "./components/dashboard/PayPeriodProgress";
import PayPeriodSelector from "./components/dashboard/PayPeriodSelector";
import StatGrid from "./components/dashboard/StatGrid";

export default function Home() {
  //this is created just for testing purposes, it will be replaced once we are able to get data from db
  const minutesWorked = 3840;
  const targetMinutes = 4800;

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
