import formatDuration from "../../utils/formatDuration";

interface PayPeriodProgressProps {
  minutesWorked: number;
  targetMinutes: number;
}

const PayPeriodProgress: React.FC<PayPeriodProgressProps> = ({
  minutesWorked,
  targetMinutes,
}) => {
  const progress =
    targetMinutes > 0 ? (minutesWorked / targetMinutes) * 100 : 0;
  const progressWidth = Math.min(100, Math.max(0, progress));

  const displayedProgress =
    progress < 100 ? Math.min(99, Math.round(progress)) : Math.round(progress);

  const getProgressMessage = (minutesWorked: number, targetMinutes: number) => {
    switch (true) {
      case targetMinutes <= 0:
        return "Set your target";
      case minutesWorked > targetMinutes:
        return `${formatDuration(minutesWorked - targetMinutes)} above target`;
      case minutesWorked === targetMinutes:
        return "Target reached";
      default:
        return `${formatDuration(targetMinutes - minutesWorked)} remaining`;
    }
  };

  return (
    <div className="p-5 bg-white flex flex-col gap-4 rounded-xl border border-slate-200">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-black">Pay period progress</p>
        <p className={`${progress < 100 ? "text-primary" : "text-success"} `}>
          {targetMinutes ? displayedProgress : ""}
          {targetMinutes > 0 ? "% completed" : "No target set"}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Pay period progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressWidth}
        className="w-full h-2.5 rounded-full  bg-primary/10 "
      >
        <div
          style={{ width: `${progressWidth}%` }}
          className={`h-2.5  ${progress < 100 ? "bg-primary" : "bg-success"}  rounded-full `}
        ></div>
      </div>
      <div className="flex justify-between text-sm text-slate-500">
        <p>
          {targetMinutes
            ? `${formatDuration(minutesWorked)} of ${formatDuration(targetMinutes)}  completed`
            : `${formatDuration(minutesWorked)} worked`}
        </p>
        <p>{getProgressMessage(minutesWorked, targetMinutes)}</p>
      </div>
    </div>
  );
};

export default PayPeriodProgress;
