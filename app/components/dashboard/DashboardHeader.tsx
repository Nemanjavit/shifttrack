import { GoPlus } from "react-icons/go";

const DashboardHeader = () => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className=" text-black font-bold text-2xl">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Welcome back, Nemanja! Here&apos;s your work overview.
        </p>
      </div>
      <button
        type="button"
        className="bg-primary flex items-center px-4 py-1.5 gap-2 transition-colors duration-150 rounded-lg text-white hover:cursor-pointer hover:bg-primary/90"
      >
        <GoPlus />
        Add hours
      </button>
    </div>
  );
};

export default DashboardHeader;
