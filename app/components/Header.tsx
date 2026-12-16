"use client";

import { usePathname } from "next/navigation";

interface HeaderProps {}

const Header: React.FC<HeaderProps> = ({}) => {
  const pathname = usePathname();

  return (
    <header className="bg-white w-full flex justify-between items-center p-1.5">
      <span className="text-gray-500">
        Workspace /{" "}
        {pathname === "/"
          ? "Dashboard"
          : pathname.slice(1).charAt(0).toUpperCase() + pathname.slice(2)}
      </span>

      <div className="bg-primary/20 w-3 h-3 rounded-full flex justify-center items-center">
        <span className="text-primary">NV</span>
      </div>
    </header>
  );
};

export default Header;
