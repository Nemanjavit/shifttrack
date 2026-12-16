import { GoPlus } from "react-icons/go";

const DashboardHeader = () => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className=" text-black font-bold text-2xl">Dashboard</h1>
        <span className="text-sm text-gray-500">
          Welcome back, Nemanja! Here's your work overview.
        </span>
      </div>
      <button className="bg-primary flex items-center px-4 py-1.5 rounded-lg text-white hover:cursor-pointer hover:bg-primary/90">
        <GoPlus />
        Add hours
      </button>
    </div>
  );
};

export default DashboardHeader;
