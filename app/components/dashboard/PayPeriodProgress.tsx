interface PayPeriodProgressProps {
  hoursWorked: number;
  targetHours: number;
}

const PayPeriodProgress: React.FC<PayPeriodProgressProps> = ({
  hoursWorked,
  targetHours,
}) => {
  const progress = targetHours > 0 ? (hoursWorked / targetHours) * 100 : 0;
  const progressWidth = Math.min(100, Math.max(0, progress));

  const getHoursInfo = (hoursWorked: number, targetHours: number) => {
    switch (true) {
      case targetHours <= 0:
        return "Set your target";
      case hoursWorked > targetHours:
        return `${hoursWorked - targetHours} hours above target`;
      case hoursWorked === targetHours:
        return "Target reached";
      default:
        return `${targetHours - hoursWorked} hours remaining`;
    }
  };

  return (
    <div className="p-5 bg-white flex flex-col gap-4 rounded-xl border border-slate-200">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-black">Pay period progress</p>
        <p className={`${progress < 100 ? "text-primary" : "text-success"} `}>
          {targetHours ? Math.round(progress) : ""}
          {targetHours > 0 ? "% completed" : "No target set"}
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
          {targetHours
            ? `${hoursWorked} of ${targetHours} hours completed`
            : `${hoursWorked} hours worked`}
        </p>
        <p>{getHoursInfo(hoursWorked, targetHours)}</p>
      </div>
    </div>
  );
};

export default PayPeriodProgress;
