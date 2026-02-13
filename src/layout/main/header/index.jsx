import { DEFUALT_USER } from "@/lib/images";
import React from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { useLocation } from "react-router";
import { headings } from "./helper";

const Header = ({ setIsSidebar }) => {
  const { pathname } = useLocation();

  return (
    <header className="flex px-3 lg:px-7 bg-white border-b border-white">
      <div className="flex justify-between items-center w-full py-[24.5px]">
        <div className="flex items-center gap-x-3">
          <div className="lg:hidden">
            <HiMenuAlt1
              onClick={() => setIsSidebar((prev) => !prev)}
              className="text-primary text-2xl"
            />
          </div>
          <h3 className="text-black font-bold text-lg xs:text-2xl sm:text-[28px] capitalize">
            {headings.find(
              (route) =>
                pathname === route.path || pathname.includes(route.path)
            )?.heading ?? "Not Found"}
          </h3>
        </div>
        <div className="flex items-center gap-[10px]">
          <div className="flex items-center justify-center sm:size-[50px] size-[40px] bg-light-white rounded-full">
            <img
              src={DEFUALT_USER}
              alt="DEFUALT_USER"
              className="sm:size-[26px] size-[20px]"
            />
          </div>
          <div>
            <h4 className="text-[#07080A] font-semibold sm:text-lg text-sm capitalize">
              Corey Philips
            </h4>
            <p className="text-grey sm:text-sm text-xs font-normal">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
