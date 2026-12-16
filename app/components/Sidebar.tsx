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

interface NavItem {
  label: string;
  href: string;
  icon: IconType;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: MdDashboard },
  { label: "Calendar", href: "/calendar", icon: MdOutlineCalendarMonth },
  { label: "Timesheet", href: "/timesheet", icon: IoTimeOutline },
  { label: "Payroll", href: "/payroll", icon: BsCurrencyDollar },
  { label: "Reports", href: "/reports", icon: TbReport },
  { label: "Settings", href: "/settings", icon: IoMdSettings },
];

const SideBar = () => {
  const pathname = usePathname();

  return (
    <aside className="flex shrink-0 flex-col h-full bg-sidebar w-64 rounded-bl-lg rounded-tl-lg p-6 text-white">
      <div className="flex items-center ">
        <div className="p-3 bg-primary rounded-lg">
          <FaRegClock size={24} />
        </div>
        <span className="ml-4">ShiftTrack</span>
      </div>

      <h2 className="my-8">WORKSPACE</h2>
      <nav className="grow">
        <ul className="flex flex-col gap-4">
          {navItems.map((navItem) => {
            const Icon = navItem.icon;
            const isActive = navItem.href === pathname;

            return (
              <li
                className={`flex rounded-lg hover:bg-primary/50 transition-all duration-150 ${isActive ? "bg-primary" : ""}`}
                key={navItem.href}
              >
                <Link
                  className="flex items-center  p-2"
                  href={navItem.href}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon className="mr-4" size={24} />
                  {navItem.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="h-px w-full opacity-30 bg-amber-50 mb-6"></div>
      <div className="footer flex flex-row">
        <div className="bg-primary w-12 h-12 rounded-full flex justify-center items-center">
          <span>NV</span>
        </div>

        <div className="flex flex-col ml-4">
          <span>Nemanja Vit</span>
          <span>Interpreter</span>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
