import React, { useState } from "react";
import DetailList from "@/pages/employee/DetailList";
import PondsDetail from "@/pages/farms/PondsDetail";

const FarmPondNavigator = ({
  farms = [],
  ponds = [],
  initialView = "farms",
  selectedFarm = null,
  selectedPond = null,
  onFarmClick,
  onPondClick,
  onBack,
  rightContent = null,
  hideBackOnPonds = false,
}) => {
  const [view, setView] = useState(initialView);
  const [currentFarm, setCurrentFarm] = useState(selectedFarm);
  const [currentPond, setCurrentPond] = useState(selectedPond);

  const getCurrentPonds = () => {
    if (currentFarm?.ponds && Array.isArray(currentFarm.ponds)) {
      return currentFarm.ponds;
    }
    return ponds;
  };

  const handleFarmClick = (farm) => {
    setCurrentFarm(farm);
    setView("ponds");
    if (onFarmClick) {
      onFarmClick(farm);
    }
  };

  const handlePondClick = (pond) => {
    setCurrentPond(pond);
    setView("pondDetail");
    if (onPondClick) {
      onPondClick(pond);
    }
  };

  const handleBack = () => {
    if (view === "pondDetail") {
      setView("ponds");
      setCurrentPond(null);
    } else if (view === "ponds") {
      setView("farms");
      setCurrentFarm(null);
    }
    if (onBack) {
      onBack();
    }
  };

  const renderView = () => {
    switch (view) {
      case "pondDetail":
        return (
          <DetailList
            title={currentPond?.title || "Pond Detail"}
            isBackButton
            handleBack={handleBack}
          >
            <PondsDetail currentPond={currentPond} />
          </DetailList>
        );
      case "ponds":
        const pondsWithDetails = getCurrentPonds().map((pond) => ({
          ...pond,
          title: pond.name,
          detailViewData: [
            { label: "Feed Used", value: `${pond.totalFeeds || 0} KG` },
            { label: "Biomass", value: `${pond.biomass || 0} KG` },
            { label: "FCR", value: `${pond.fcr || 0}%` },
          ],
        }));
        return (
          <DetailList
            title={currentFarm?.title || currentFarm?.name || "Ponds List"}
            data={pondsWithDetails}
            isBackButton={!hideBackOnPonds && !!currentFarm}
            handleBack={handleBack}
            handleBoxClick={handlePondClick}
            rightContent={rightContent}
          />
        );
      case "farms":
      default:
        const farmsWithDetails = farms.map((farm) => ({
          ...farm,
          title: farm.name,
          detailViewData: [
            { label: "Today's Feed", value: `${farm.todayFeeds || 0} KG` },
            { label: "Total Feed", value: `${farm.totalFeeds || 0} KG` },
            { label: "Biomass", value: `${farm.biomass || 0} KG` },
          ],
        }));
        return (
          <DetailList
            title="Farms List"
            data={farmsWithDetails}
            handleBoxClick={handleFarmClick}
          />
        );
    }
  };

  return <>{renderView()}</>;
};

export default FarmPondNavigator;
