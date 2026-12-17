import DashboardHeader from "./components/dashboard/DashboardHeader";
import PayPeriodProgress from "./components/dashboard/PayPeriodProgress";
import PayPeriodSelector from "./components/dashboard/PayPeriodSelector";
import StatGrid from "./components/dashboard/StatGrid";

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <DashboardHeader />
      <PayPeriodSelector />
      <StatGrid />
      <PayPeriodProgress hoursWorked={64} targetHours={80} />
    </div>
  );
}
