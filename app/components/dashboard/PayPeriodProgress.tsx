import { useMemo } from "react";

interface PayPeriodProgressProps {
  hoursWorked: number;
  targetHours: number;
}

const PayPeriodProgress: React.FC<PayPeriodProgressProps> = ({
  hoursWorked,
  targetHours,
}) => {
  const progress = useMemo(() => {
    return (hoursWorked / targetHours) * 100;
  }, [hoursWorked, targetHours]);

  return (
    <div className="p-5 bg-white flex flex-col gap-4 rounded-xl border border-slate-200">
      <div className="flex justify-between items-center">
        <p className="font-semibold text-black">Pay period progress</p>
        <p
          className={`${progress < 100 ? "text-primary" : "text-success/90"} `}
        >
          {isFinite(progress) ? progress : 0} % completed
        </p>
      </div>
      <div className="w-full h-2 rounded-sm  bg-primary/10 overflow-x-hidden">
        <div
          style={{ width: `${Math.max(0, progress)}%` }}
          className={`h-2  ${progress < 100 ? "bg-primary" : "bg-success/90"}  rounded-sm `}
        ></div>
      </div>
      <div className="flex justify-between">
        <p>
          {hoursWorked} of {targetHours} hours completed
        </p>
        <p>
          {Math.abs(targetHours - hoursWorked)}
          {hoursWorked <= targetHours ? "hours remaining" : "h above target"}
        </p>
      </div>
    </div>
  );
};

export default PayPeriodProgress;
