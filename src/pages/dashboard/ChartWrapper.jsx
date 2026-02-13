import React from "react";

const ChartWrapper = ({ title, filters, children }) => {
  return (
    <div className="bg-white rounded-[42px] px-[30px] pt-[30px] pb-[40px] space-y-[34px]">
      <div className="flex flex-wrap items-center justify-between gap-[14px]">
        <p className="text-black font-semibold text-[20px]">{title}</p>
        <div className="flex flex-wrap items-center gap-[14px]">{filters}</div>
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
};

export default ChartWrapper;
