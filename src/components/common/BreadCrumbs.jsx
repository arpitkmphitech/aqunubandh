import { cn } from "@/lib/utils";
import React from "react";
import { Link } from "react-router";
import { ARROW_RIGHT_ICON } from "@/lib/images";

const BreadCrumbs = ({ items = [], className }) => {
  return (
    <nav
      className={cn("flex items-center text-xl text-grey space-x-1", className)}
    >
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-1">
          {index > 0 ? (
            <img
              src={ARROW_RIGHT_ICON}
              alt="arrow-right"
              className="w-4 h-4 mt-1 mx-[6px]"
            />
          ) : null}
          {item.href ? (
            <Link
              to={item.href}
              className={cn(
                "capitalize",
                index === items.length - 1 ? "text-primary font-semibold" : ""
              )}
            >
              {item.label}
            </Link>
          ) : (
            <span
              className={cn(
                "capitalize",
                index === items.length - 1
                  ? "text-primary font-medium"
                  : "text-grey"
              )}
            >
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
};

export default BreadCrumbs;
