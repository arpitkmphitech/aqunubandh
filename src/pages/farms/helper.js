import {
  BIOMASS_ICON,
  EMPLOYEE_1_IMAGE,
  EMPLOYEE_2_IMAGE,
  FCR_ICON,
  FEEDS_ICON,
  GENETIC_LINE,
  GROWTH_ICON,
  RATE_ICON,
} from "@/lib/images";

export const getFarmFromUserFarms = (userData, farmId) => {
  const farms = userData?.farms || [];
  if (!farmId) return null;
  return farms.find((f) => f._id === farmId) || null;
};

export const getPondsFromFarm = (farm) => farm?.ponds || [];

export const farmComponent = {
  FARM_DETAIL: "FARM_DETAIL",
  PONDS_DETAIL: "PONDS_DETAIL",
};

export const breadCrumbItems = [
  { label: "Farm List", href: "/farms" },
  { label: "Farm Detail" },
];

export const pondsDetails = [
  {
    label: "Biomass",
    value: "7800 KG",
    icon: BIOMASS_ICON,
    color: "bg-light-green",
  },
  {
    label: "FCR",
    value: "1.45",
    icon: FCR_ICON,
    color: "bg-light-blue",
  },
  {
    label: "Growth Rate",
    value: "1.19 g/day",
    icon: GROWTH_ICON,
    color: "bg-light-orange",
  },
  {
    label: "Total Feeds",
    value: "1600 KG",
    icon: FEEDS_ICON,
    color: "bg-light-purple",
  },
];

export const rateDetails = {
  label: "Survival Rate",
  value: "87%",
  icon: RATE_ICON,
  color: "bg-sea-green",
};

export const detailView = [
  {
    label: "Today’s Feed",
    value: "170 KG",
  },
  {
    label: "Total Feed",
    value: "950 KG",
  },
  {
    label: "Biomass",
    value: "700 KG",
  },
];

export const pondsDetailView = [
  {
    label: "Feed Used",
    value: "1200 KG",
  },
  {
    label: "Biomass",
    value: "700 KG",
  },
  {
    label: "FCR",
    value: "1.5%",
  },
];

export const farmsList = [
  {
    title: "Ocean Blue Farm",
    ponds: 10,
    detailViewData: detailView,
  },
  {
    title: "Aqua Harvest",
    ponds: 10,
    detailViewData: detailView,
  },
];

export const pondsList = [
  {
    title: "Pond #1",
    description: "Active for 30 Days",
    detailViewData: pondsDetailView,
    employeeDetail: {
      name: "Craig Gouse",
      profile: EMPLOYEE_1_IMAGE,
      email: "craig@gmail.com",
    },
  },
  {
    title: "Pond #2",
    description: "Active for 30 Days",
    detailViewData: pondsDetailView,
    employeeDetail: {
      name: "Alfredo Gouse",
      profile: EMPLOYEE_2_IMAGE,
      email: "alfredo@gmail.com",
    },
  },
];

export const trendChartData = [
  { label: "Monday", value: 5.3 },
  { label: "Tuesday", value: 8.6 },
  { label: "Wednesday", value: 2.5 },
  { label: "Thursday", value: 3.8 },
  { label: "Friday", value: 3.8 },
  { label: "Saturday", value: 3.8 },
  { label: "Sunday", value: 3.8 },
];

export const biomassAccumulationData = [
  { label: "Monday", value: 500 },
  { label: "Tuesday", value: 700 },
  { label: "Wednesday", value: 1000 },
  { label: "Thursday", value: 900 },
  { label: "Friday", value: 1200 },
  { label: "Saturday", value: 1200 },
  { label: "Sunday", value: 1200 },
];
