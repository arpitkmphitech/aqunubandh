import Image from "@/components/common/Images";
import { DEFAULT_PROFILE_IMAGE } from "@/lib/images";
import React from "react";

const DetailProfileBox = ({ data }) => {
  return (
    <div className="bg-white p-[15px] rounded-3xl h-full ">
      <div className="h-[140px] xl:h-[160px] rounded-[20px] bg-[#E7E7E7]"></div>
      <div className="flex justify-center flex-col items-center border-b mx-3 border-[#EEEFEF] pb-5 relative top-[-75px]">
        <div>
          <Image
            src={data?.profile || DEFAULT_PROFILE_IMAGE}
            alt="profile"
            className="sm:size-[120px] size-[100px] rounded-full object-cover border-white border-[6px]"
          />
        </div>
        <p className="text-lg font-semibold text-[#1D1D1D] text-center mt-2 capitalize">
          {data.name}
        </p>
      </div>
      <div className="-mt-14 flex flex-col space-y-4 px-3">
        <div className="flex flex-col gap-1">
          <p className="text-[#969696] text-sm font-normal ">Email</p>
          <p className="text-[#1D1D1D] text-base font-medium wrap-anywhere lowercase">
            {data.email}
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[#969696] text-sm font-normal ">Phone Number</p>
          <p className="text-[#1D1D1D] text-base font-medium ">
            +{data.cCode} {data.phone}
          </p>
        </div>
      </div>
      {/* {employeeDetail && (
        <div className="px-3">
          <div className="mb-5 mt-10">
            <p className="text-base font-semibold text-black mb-1">
              Employee Detail
            </p>
            <div className="w-[55px] h-[2px] bg-primary"></div>
          </div>
          <div className="flex items-center gap-2">
            <div>
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  src={employeeDetail.profile}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-[14px] font-medium text-black capitalize">
                {employeeDetail.name}
              </p>
              <p className="text-[12px] text-grey font-normal wrap-anywhere lowercase">
                {employeeDetail.email}
              </p>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
};

export default DetailProfileBox;
