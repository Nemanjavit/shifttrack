interface PayPeriodProgressProps {
  hoursWorked: number;
  targetHours: number;
}

const PayPeriodProgress: React.FC<PayPeriodProgressProps> = ({
  hoursWorked,
  targetHours,
}) => {
  const progress = targetHours > 0 ? (hoursWorked / targetHours) * 100 : 0;

  const getHoursInfo = (hoursWorked: number, targetHours: number) => {
    switch (true) {
      case targetHours <= 0:
        return "Set your target";
      case hoursWorked > targetHours:
        return " hours above target";
      case hoursWorked === targetHours:
        return "Target reached";
      default:
        return " hours remaining";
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
      <div className="w-full h-2.5 rounded-full  bg-primary/10 ">
        <div
          role="progressbar"
          style={{
            width: `${progress < 100 ? Math.max(0, progress) : Math.min(100, progress)}%`,
          }}
          className={`h-2  ${progress < 100 ? "bg-primary" : "bg-success"}  rounded-sm `}
        ></div>
      </div>
      <div className="flex justify-between text-sm text-slate-500">
        <p>
          {hoursWorked ? hoursWorked : ""}{" "}
          {hoursWorked && targetHours ? "of" : ""}{" "}
          {targetHours ? targetHours : ""} hours
          {targetHours ? " completed" : " worked"}
        </p>
        <p>
          {targetHours
            ? Math.abs(targetHours - hoursWorked)
              ? Math.abs(targetHours - hoursWorked)
              : ""
            : ""}
          {getHoursInfo(hoursWorked, targetHours)}
        </p>
      </div>
    </div>
  );
};

export default PayPeriodProgress;
