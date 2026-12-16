"use client";

import { FaRegClock } from "react-icons/fa6";
import { MdDashboard } from "react-icons/md";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import { BsCurrencyDollar } from "react-icons/bs";
import { TbReport } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IconType } from "react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SideBarProps {}

interface navItem {
  label: string;
  href: string;
  icon: IconType;
}

const navItems: navItem[] = [
  { label: "Dashboard", href: "/", icon: MdDashboard },
  { label: "Calendar", href: "/calendar", icon: MdOutlineCalendarMonth },
  { label: "Timesheet", href: "/timesheet", icon: IoTimeOutline },
  { label: "Payroll", href: "/payroll", icon: BsCurrencyDollar },
  { label: "Reports", href: "/reports", icon: TbReport },
  { label: "Settings", href: "/settings", icon: IoMdSettings },
];

const SideBar: React.FC<SideBarProps> = ({}) => {
  const pathname = usePathname();

  console.log(pathname);
  return (
    <>
      <div className="flex items-center ">
        <div className="p-0.5 bg-primary rounded-lg">
          <FaRegClock size={24} />
        </div>
        <span className="ml-1">ShiftTrack</span>
      </div>

      <h2 className="my-2">WORKSPACE</h2>

      <ul className="flex grow flex-col gap-0.5">
        {navItems.map((navItem) => {
          const Icon = navItem.icon;
          const isActive = navItem.href === pathname;

          return (
            <li
              className={`flex items-center p-0.5 rounded-lg hover:bg-primary/50 transition-all duration-150 ${isActive && "bg-primary"}`}
              key={navItem.href}
            >
              <Icon className="mr-1" size={24} />
              <Link href={navItem.href}>{navItem.label}</Link>
            </li>
          );
        })}
      </ul>

      <div className="h-px w-full opacity-30 bg-amber-50 mb-1.5"></div>
      <div className="footer flex flex-row">
        <div className="bg-primary w-3 h-3 rounded-full flex justify-center items-center">
          <span>NV</span>
        </div>

        <div className="flex flex-col ml-1">
          <span>Nemanja Vit</span>
          <span>Interpreter</span>
        </div>
      </div>
    </>
  );
};

export default SideBar;
