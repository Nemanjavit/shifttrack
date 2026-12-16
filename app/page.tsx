import DashboardHeader from "./components/dashboard/DashboardHeader";
import PayPeriodSelector from "./components/dashboard/PayPeriodSelector";
import StatGrid from "./components/dashboard/StatGrid";

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <DashboardHeader />
      <PayPeriodSelector />
      <StatGrid />
    </div>
  );
}
