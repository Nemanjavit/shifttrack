import StatCard from "./StatCard";
import { IoTimeOutline } from "react-icons/io5";
import { CiWallet } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineCalendarMonth } from "react-icons/md";
import type { StatCardType } from "./types";
import formatDuration from "../../utils/formatDuration";

interface StateGridProps {
  minutesWorked: number;
  targetMinutes: number;
}

const StatGrid: React.FC<StateGridProps> = ({
  minutesWorked,
  targetMinutes,
}) => {
  const statistics: StatCardType[] = [
    {
      label: "Hours worked",
      value: formatDuration(minutesWorked),
      description:
        targetMinutes > 0
          ? `Of ${formatDuration(targetMinutes)} target`
          : "No target set",
      icon: IoTimeOutline,
    },
    {
      label: "Gross earnings",
      value: "$7,040",
      description: "Estimated · MXN",
      icon: CiWallet,
    },
    {
      label: "Hourly rate",
      value: "$110",
      description: "L4 Interpreter",
      icon: FaArrowTrendUp,
    },
    {
      label: "Days worked",
      value: "8",
      description: "This pay period",
      icon: MdOutlineCalendarMonth,
    },
  ];

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
      {statistics.map((stat) => {
        return <StatCard key={stat.label} stat={stat} />;
      })}
    </div>
  );
};

export default StatGrid;
