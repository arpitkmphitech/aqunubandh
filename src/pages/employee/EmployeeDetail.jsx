import BreadCrumbs from "@/components/common/BreadCrumbs";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import DetailProfileBox from "./DetailProfileBox";
import FarmPondNavigator from "@/components/common/FarmPondNavigator";
import { breadCrumbItems } from "./helper";
import { useGetUserDetails } from "@/hooks/users/useGetUserDetails";
import Loading from "@/components/common/Loading";

const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userDetails, isLoading, isError } = useGetUserDetails(id);

  useEffect(() => {
    if (isError) {
      navigate("/users", { replace: true });
    }
  }, [isError]);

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
            <DetailProfileBox data={userDetails} />
          </div>
          <div className="xl:col-span-3 col-span-4">
            <FarmPondNavigator
              farms={userDetails?.farms || []}
              initialView="farms"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDetail;
