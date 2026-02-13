import { cn } from "@/lib/utils";
import React from "react";

const GeneticDetailBox = ({ item }) => {
  return (
    <div
      className={cn(
        item.color,
        "flex items-center gap-[8px] rounded-[10px] px-4 py-5",
      )}
    >
      <div className="h-[46px] w-[46px] flex items-center justify-center bg-white rounded-full overflow-hidden">
        <img src={item.icon} alt={item.label} className="w-5 h-5" />
      </div>
      <div>
        <p className="text-lg font-semibold text-black">{item.value}</p>
        <p className="text-xs font-normal text-grey">{item.label}</p>
      </div>
      <div className="w-[1px] h-9 mx-10 bg-grey"></div>
      <div>
        <p className="text-lg font-semibold text-black">{item.value2}</p>
        <p className="text-xs font-normal text-grey">{item.label2}</p>
      </div>
    </div>
  );
};

export default GeneticDetailBox;
