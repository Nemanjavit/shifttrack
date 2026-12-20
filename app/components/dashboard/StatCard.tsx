import type { StatCardType } from "./types";

interface StatCardProps {
  stat: StatCardType;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  const Icon = stat.icon;

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 p-5 bg-white">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-500">{stat.label}</p>
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex justify-center items-center text-primary">
          <Icon size={24} />
        </div>
      </div>
      <p className="text-[28px] font-bold">{stat.value}</p>
      <p className="text-sm text-slate-500">{stat.description}</p>
    </div>
  );
};

export default StatCard;
