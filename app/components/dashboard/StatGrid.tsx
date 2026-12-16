import StatCard from "./StatCard";
import { IoTimeOutline } from "react-icons/io5";
import { CiWallet } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { StatCardType } from "./types";

const statistics: StatCardType[] = [
  {
    lablel: "Hours worked",
    value: "64h",
    description: "Of 80 target hours",
    icon: IoTimeOutline,
  },
  {
    lablel: "Gross earnings",
    value: "$7,040",
    description: "Estimated · MXN",
    icon: CiWallet,
  },
  {
    lablel: "Hourly rate",
    value: "$110",
    description: "L4 Interpreter",
    icon: FaArrowTrendUp,
  },
  {
    lablel: "Days worked",
    value: "8",
    description: "This pay period",
    icon: MdOutlineCalendarMonth,
  },
];
const StatGrid = ({}) => {
  return (
    <div className="grid   md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statistics.map((stat) => {
        return <StatCard key={stat.lablel} stat={stat} />;
      })}
    </div>
  );
};

export default StatGrid;
