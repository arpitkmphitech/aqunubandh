import NavIcon from "@/components/common/NavIcon";
import React, { useMemo } from "react";
import {
  EMPLOYEE_ACTIVE_ICON,
  EMPLOYEE_ICON,
  FARM_ACTIVE_ICON,
  FARM_ICON,
  FINANCE_ACTIVE_ICON,
  FINANCE_ICON,
  GENETIC_LINE_ACTIVE_ICON,
  GENETIC_LINE_ICON,
  LOGOUT_ICON,
} from "@/lib/images";
import { Link, useLocation } from "react-router";
import { cn } from "@/lib/utils";

const SideMenu = ({ handleSignOut }) => {
  const { pathname } = useLocation();
  const sidebar_menu = useMemo(
    () => [
      {
        name: "User List",
        to: "/users",
        icon: <NavIcon active={EMPLOYEE_ACTIVE_ICON} base={EMPLOYEE_ICON} />,
      },
      {
        name: "Farm List",
        to: "/farms",
        icon: <NavIcon active={FARM_ACTIVE_ICON} base={FARM_ICON} />,
      },
      {
        name: "Finance",
        to: "/finance",
        icon: <NavIcon active={FINANCE_ACTIVE_ICON} base={FINANCE_ICON} />,
      },
      {
        name: "Genetic Lines",
        to: "/genetic-lines",
        icon: (
          <NavIcon active={GENETIC_LINE_ACTIVE_ICON} base={GENETIC_LINE_ICON} />
        ),
      },
    ],
    [],
  );
  return (
    <>
      <div className="flex h-full flex-1 flex-col px-4 gap-y-[20px]">
        {sidebar_menu?.map((item, index) => (
          <Link
            to={item.to}
            data-active={pathname === item.to || pathname.includes(item.to)}
            key={index}
            className={cn(
              "flex group relative data-[active=true]:bg-primary hover:bg-primary bg-light-white px-4 py-3 transition-all duration-200 items-center gap-x-2 rounded-[10px] capitalize",
            )}
          >
            <div>{item.icon}</div>
            <div className="font-medium text-[16px] group-hover:text-white group-data-[active=true]:text-white text-[#404040] ">
              {item.name}
            </div>
          </Link>
        ))}
      </div>
      <button
        type="button"
        onClick={handleSignOut}
        className="flex mx-4 mb-2 group relative bg-light-white px-4 py-3.5  transition-all duration-200 cursor-pointer group items-center gap-x-2 rounded-[10px]"
      >
        <div>
          <NavIcon className="" base={LOGOUT_ICON} active={LOGOUT_ICON} />
        </div>
        <div className="font-medium text-[17px] text-[#404040] capitalize">
          Sign Out
        </div>
      </button>
    </>
  );
};

export default SideMenu;
