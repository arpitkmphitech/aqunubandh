import React from "react";
import moment from "moment";
import PondsDetailBox from "./PondsDetailBox";
import GeneticDetailItem from "./GeneticDetailBox";
import Image from "@/components/common/Images";
import {
  BIOMASS_ICON,
  DEFAULT_PROFILE_IMAGE,
  FCR_ICON,
  FEEDS_ICON,
  GENETIC_LINE,
  GROWTH_ICON,
  RATE_ICON,
} from "@/lib/images";

const PondsDetail = ({ currentPond }) => {
  const feeds = currentPond?.feeds ?? [];
  const samplingData = currentPond?.samplingData ?? [];

  const rateDetails = {
    label: "Survival Rate",
    value: `${currentPond?.survivalRate || 0}%`,
    icon: RATE_ICON,
    color: "bg-sea-green",
  };

  const geneticLineDetails = {
    label: "Genetic Line",
    value: currentPond?.cycle?.geneticLine || "-",
    value2: currentPond?.cycle?.stockingQuantity || 0,
    label2: "Stocking Density",
    icon: GENETIC_LINE,
    color: "bg-sea-green",
  };

  const pondsDetails = [
    {
      label: "Biomass",
      value: `${currentPond?.biomass || 0} KG`,
      icon: BIOMASS_ICON,
      color: "bg-light-green",
    },
    {
      label: "FCR",
      value: `${currentPond?.fcr || 0}`,
      icon: FCR_ICON,
      color: "bg-light-blue",
    },
    {
      label: "Growth Rate",
      value: `${currentPond?.growthRate || 0} g/day`,
      icon: GROWTH_ICON,
      color: "bg-light-orange",
    },
    {
      label: "Total Feeds",
      value: `${currentPond?.totalFeeds || 0} KG`,
      icon: FEEDS_ICON,
      color: "bg-light-purple",
    },
  ];

  const FeedChartTable = () => (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg text-gray-800">Feed Chart</h3>
      </div>
      <div className="overflow-x-auto rounded-[12px] border border-gray-200">
        <table className="w-full border-collapse text-sm text-gray-700">
          <thead className="bg-[#EBECF266] text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Date</th>
              <th className="px-4 py-3 text-center font-medium">6:30 am</th>
              <th className="px-4 py-3 text-center font-medium">9:30 am</th>
              <th className="px-4 py-3 text-center font-medium">12:30 pm</th>
              <th className="px-4 py-3 text-center font-medium">4:30 pm</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {feeds?.length > 0 ? (
              feeds.map((row) => (
                <tr key={row._id}>
                  <td className="px-4 py-3 font-medium text-blue-600">
                    {row.date ? moment(row.date).format("DD/MM/YYYY") : "-"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.sixWeight ?? "-"} KG
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.nineWeight ?? "-"} KG
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.twelveWeight ?? "-"} KG
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.fourWeight ?? "-"} KG
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-3 text-center">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const SamplingDataTable = () => (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg text-gray-800">Sampling Data</h3>
      </div>
      <div className="overflow-x-auto rounded-[12px] border border-gray-200">
        <table className="w-full border-collapse text-sm text-gray-700">
          <thead className="bg-[#EBECF266] text-gray-600">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Date</th>
              <th className="px-4 py-3 text-center font-medium">Count</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {samplingData?.length > 0 ? (
              samplingData.map((row) => (
                <tr key={row._id}>
                  <td className="px-4 py-3 font-medium text-blue-600">
                    {row.date ? moment(row.date).format("DD/MM/YYYY") : "-"}
                  </td>
                  <td className="px-4 py-3 text-center">{row.count ?? "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="px-4 py-3 text-center">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[15px] mb-3">
        <GeneticDetailItem item={geneticLineDetails} />
        <PondsDetailBox item={rateDetails} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[15px]">
        {pondsDetails.map((item, index) => (
          <PondsDetailBox key={index} item={item} />
        ))}
      </div>
      <div className="px-3">
        <div className="mb-5 mt-10">
          <p className="text-base font-semibold text-black mb-1">
            Employee Detail
          </p>
          <div className="w-[55px] h-[2px] bg-primary"></div>
        </div>
        {currentPond?.employees && currentPond?.employees?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[15px]">
            {currentPond?.employees.map((employee, index) => (
              <div
                key={employee.id ?? index}
                className="flex items-center gap-2"
              >
                <div>
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={employee.profile || DEFAULT_PROFILE_IMAGE}
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-black capitalize truncate">
                    {employee.name}
                  </p>
                  <p className="text-[12px] text-grey font-normal truncate lowercase">
                    {employee.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-3">No employee found</div>
        )}
      </div>
      <div className="flex flex-col gap-4 mt-3">
        <FeedChartTable />
        <SamplingDataTable />
      </div>
      {/* <div className="grid grid-cols-1 gap-4 mt-[34px]">
        <div className="space-y-[11px]">
          <h3 className="text-black font-semibold text-[20px]">Growth Trend</h3>
          <div className="bg-input rounded-[10px] px-[16px] py-[18px]">
            <TrendChart data={trendChartData} tickChar={2} />
          </div>
        </div>
        <div className="space-y-[11px]">
          <h3 className="text-black font-semibold text-[20px]">
            Biomass Accumulation
          </h3>
          <div className="bg-input rounded-[10px] px-[16px] py-[18px]">
            <TrendChart data={biomassAccumulationData} tickChar={2} />
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default PondsDetail;
