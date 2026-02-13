import { ARROW_RIGHT_BLUE_ICON } from "@/lib/images";
import React from "react";
import { IoChevronBack } from "react-icons/io5";

const DetailList = ({
  title,
  isBackButton = false,
  data = [],
  handleBack,
  handleBoxClick,
  rightContent = null,
  children,
}) => {
  return (
    <div className="bg-white rounded-[28px] h-full">
      <div className="bg-[#F2F2F2] p-[24px] rounded-t-[28px]">
        <div className="flex items-center justify-between gap-[10px]">
          <div className="flex items-center gap-[10px]">
            {isBackButton && (
              <div
                className="bg-white rounded-full h-[36px] w-[36px] flex items-center justify-center cursor-pointer"
                onClick={handleBack}
              >
                <IoChevronBack className="text-black" />
              </div>
            )}
            <p className="text-black font-semibold text-[22px] capitalize">
              {title}
            </p>
          </div>
          {rightContent && <div>{rightContent}</div>}
        </div>
      </div>
      <div className="md:p-[24px] p-[15px]">
        {children}
        {!children &&
          (data && data.length > 0 ? (
            <div className="flex gap-8 flex-wrap">
              {data.map((elem, index) => (
                <div
                  className="bg-[#F8F8F8] rounded-[16px] p-[16px] w-[345px] relative flex flex-col gap-[10px]"
                  key={index}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-black font-semibold text-lg leading-7 mb-1">
                        {elem.name}
                      </p>
                      {elem.description && (
                        <p className="text-[#404040] text-[12px] mb-1">
                          {elem.description}
                        </p>
                      )}
                      {elem.subDescription && (
                        <p className="text-[#404040] text-[12px] mb-1">
                          {elem.subDescription}
                        </p>
                      )}
                    </div>
                    {handleBoxClick && (
                      <div
                        className="bg-[#E5EAF9] rounded-full h-[30px] w-[30px] flex items-center justify-center hover:cursor-pointer transition-opacity hover:opacity-80"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBoxClick(elem);
                        }}
                      >
                        <img src={ARROW_RIGHT_BLUE_ICON} alt="arrow" />
                      </div>
                    )}
                  </div>
                  {elem.detailViewData && elem.detailViewData.length > 0 && (
                    <div className="bg-white rounded-[12px] px-[14px] py-[12px] flex justify-between items-center">
                      {elem.detailViewData.map((item, itemIndex) => (
                        <React.Fragment key={itemIndex}>
                          <div className="">
                            <p className="text-[#98A1AB] text-[12px] mb-1">
                              {item.label}
                            </p>
                            <p className="text-[#404040] text-[12px] font-medium">
                              {item.value}
                            </p>
                          </div>
                          {itemIndex !== elem.detailViewData.length - 1 && (
                            <div className="border-l border-[rgba(158,160,173,0.13)] h-10 mx-4"></div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                  <div>
                    {elem.employeeDetail && (
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full overflow-hidden">
                          <img
                            src={elem.employeeDetail.profile}
                            alt="profile"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-black text-[14px] font-medium">
                            {elem.employeeDetail.name}
                          </p>
                          <p className="text-grey text-[12px] font-normal">
                            Employee
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[calc(100vh-400px)]">
              <p className="text-grey text-lg font-normal">
                {title.toLowerCase().includes("farm")
                  ? "No farms found"
                  : title.toLowerCase().includes("pond")
                    ? "No ponds found"
                    : null}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default DetailList;
