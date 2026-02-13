import React from "react";
import { Card } from "@/components/ui/card";
import { Button as ButtonUI } from "@/components/ui/button";
import { COIN_ICON, EDIT_ICON } from "@/lib/images";
import { useNavigate } from "react-router";
import { useGetFinanceList } from "@/hooks/finance/useGetFinanceList";
import Loading from "@/components/common/Loading";
import { formatLabel } from "./helper";

const Finance = () => {
  const navigate = useNavigate();
  const { financeList, isLoading } = useGetFinanceList();

  return isLoading ? (
    <div className="flex items-center justify-center h-full">
      <Loading />
    </div>
  ) : financeList.length < 0 ? (
    <div className="flex items-center justify-center h-full">
      <p className="text-grey text-base">No data found</p>
    </div>
  ) : (
    <div className="md:p-[30px] sm:p-[20px] p-[15px]">
      <div className="bg-white rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-[28px] font-bold text-[#404040]">
            Finance List
          </h2>
          <ButtonUI
            type="button"
            variant="ghost"
            className="flex items-center gap-[10px] text-primary font-medium text-lg bg-white hover:bg-white hover:text-primary cursor-pointer"
            onClick={() =>
              navigate("/finance/update-price", { state: { financeList } })
            }
          >
            <img src={EDIT_ICON} alt="edit" className="w-6 h-6" />
            <span>Edit</span>
          </ButtonUI>
        </div>
        <div className="border-t-2 border-dashed border-light-grey my-[30px] opacity-40" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {financeList.map((item) => (
            <Card
              key={item._id}
              className="bg-input border-0 shadow-none rounded-[14px] p-0"
            >
              <div className="flex items-center gap-2.5 p-5">
                <span className="flex items-center justify-center w-12 h-12 bg-light-white rounded-full">
                  <img src={COIN_ICON} alt="coin" className="w-6 h-6" />
                </span>
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-black">
                    ${item.price}
                  </span>
                  <span className="text-sm text-grey font-normal">
                    {formatLabel(item)}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Finance;
