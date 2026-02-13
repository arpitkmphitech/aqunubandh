import React, { useCallback, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  dashboardData,
  farmsOptions,
  farmsYearOptions,
  getFeedRecords,
} from "./helper";
import SelectFilter from "@/components/custom/SelectFilter";
import FeedChart from "./FeedChart";
import ChartWrapper from "./ChartWrapper";
import GrowthChart from "./GrowthChart";

const Dashboard = () => {
  const [farmFilter, setFarmFilter] = useState({
    farm: "",
    year: "year",
  });
  const [feedFilter, setFeedFilter] = useState({
    feed: "",
    year: "year",
  });

  const farmGrowthRecords = useMemo(
    () => getFeedRecords(farmFilter.year),
    [farmFilter]
  );

  const feedRecords = useMemo(
    () => getFeedRecords(feedFilter.year),
    [feedFilter]
  );

  const handleFarmFilter = (flag, value) => {
    setFarmFilter({ ...farmFilter, [flag]: value });
  };

  const handleFeedFilter = (flag, value) => {
    setFeedFilter({ ...feedFilter, [flag]: value });
  };

  const getTickChar = useCallback((filterValue) => {
    if (filterValue === "week" || filterValue === "year") {
      return 3;
    } else {
      return null;
    }
  }, []);

  return (
    <div className="md:p-[30px] sm:p-[20px] p-[15px]">
      <div className="space-y-[30px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:gap-x-[34px] gap-x-[20px] gap-y-[20px]">
          {dashboardData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[20px] p-6 flex justify-between items-start"
            >
              <div>
                <h3 className="text-grey font-normal text-base">
                  {item.title}
                </h3>
                <h3 className="text-black font-bold text-[28px] flex items-center gap-x-[2px]">
                  {item.prefix}
                  {item.value}
                </h3>
              </div>
              <div
                className={cn(
                  "w-[46px] h-[46px] rounded-[6px] flex items-center justify-center",
                  item.color
                )}
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-[28px] w-[28px]"
                />
              </div>
            </div>
          ))}
        </div>
        <ChartWrapper
          title="Farms Growth"
          filters={
            <>
              <SelectFilter
                value={farmFilter.farm}
                handleOnChange={handleFarmFilter}
                options={farmsOptions}
                placeholder="Select farm"
                name="farm"
              />
              <SelectFilter
                value={farmFilter.year}
                handleOnChange={handleFarmFilter}
                options={farmsYearOptions}
                placeholder="Year"
                name="year"
              />
            </>
          }
        >
          <GrowthChart
            className={cn(farmFilter.year === "year")}
            title="Farms"
            data={farmGrowthRecords}
            filter={farmFilter.year}
            tickChar={getTickChar(farmFilter.year)}
          />
        </ChartWrapper>
        <ChartWrapper
          title="Feed Record"
          filters={
            <>
              <SelectFilter
                value={feedFilter.farm}
                handleOnChange={handleFeedFilter}
                options={farmsOptions}
                placeholder="Select farm"
                name="farm"
              />
              <SelectFilter
                value={feedFilter.year}
                handleOnChange={handleFeedFilter}
                options={farmsYearOptions}
                placeholder="Year"
                name="year"
              />
            </>
          }
        >
          <FeedChart
            className={cn(feedFilter.year === "year")}
            label="Feed"
            title="Feed"
            chartData={feedRecords}
            filter={feedFilter.year}
          />
        </ChartWrapper>
      </div>
    </div>
  );
};

export default Dashboard;
