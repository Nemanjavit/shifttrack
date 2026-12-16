"use client";

import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="bg-white w-full flex justify-between items-center h-16 px-6 shrink-0">
      <span className="text-gray-500">
        Workspace /{" "}
        {pathname === "/"
          ? "Dashboard"
          : pathname.slice(1).charAt(0).toUpperCase() + pathname.slice(2)}
      </span>

      <div className="bg-primary/20 w-12 h-12 rounded-full flex justify-center items-center">
        <span className="text-primary">NV</span>
      </div>
    </header>
  );
};

export default Header;
