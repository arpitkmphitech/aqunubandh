import BreadCrumbs from "@/components/common/BreadCrumbs";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import FarmPondNavigator from "@/components/common/FarmPondNavigator";
import {
  breadCrumbItems,
  getFarmFromUserFarms,
  getPondsFromFarm,
} from "./helper";
import { SEND_ICON } from "@/lib/images";
import { useGetFarmDetails } from "@/hooks/farm/useGetFarmDetails";
import DetailProfileBox from "../employee/DetailProfileBox";
import Loading from "@/components/common/Loading";

const FarmDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { farmDetails, isLoading, isError } = useGetFarmDetails(id);

  useEffect(() => {
    if (isError) {
      navigate("/farms", { replace: true });
    }
  }, [isError, navigate]);

  const selectedFarm = getFarmFromUserFarms(farmDetails, id);
  const ponds = getPondsFromFarm(selectedFarm);

  const rightContent = (
    <div className="bg-[rgba(50,99,254,0.1)] rounded-full h-[30px] w-[30px] flex items-center justify-center">
      <img src={SEND_ICON} alt="send" />
    </div>
  );

  return (
    <div className="md:p-[30px] sm:p-[20px] p-[15px] h-full">
      <BreadCrumbs items={breadCrumbItems} />
      {isLoading ? (
        <div className="flex items-center justify-center h-full">
          <Loading />
        </div>
      ) : (
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 grid-cols-1 gap-8 w-full md:py-[30px] sm:py-[20px] py-[15px] h-full">
          <div className="xl:col-span-1 col-span-4">
            <DetailProfileBox data={farmDetails || {}} />
          </div>
          <div className="xl:col-span-3 col-span-4">
            <FarmPondNavigator
              ponds={ponds}
              initialView="ponds"
              selectedFarm={selectedFarm}
              hideBackOnPonds
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmDetail;
