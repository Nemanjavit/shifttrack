import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";

const PayPeriodSelector = () => {
  return (
    <div className="flex justify-between p-5 border border-solitude rounded-xl bg-white">
      <div className="flex text-sm ">
        <p className="text-gray-500 mr-10">Current pay period</p>
        <p>December 1 - 15, 2026</p>
      </div>

      <div className=" text-gray-500">
        <button
          aria-label="Previous pay period"
          className="mr-4 hover:cursor-pointer"
          type="button"
        >
          <IoIosArrowBack />
        </button>
        <button
          aria-label="Next pay period"
          className="hover:cursor-pointer"
          type="button"
        >
          <IoIosArrowForward />
        </button>
      </div>
    </div>
  );
};

export default PayPeriodSelector;
