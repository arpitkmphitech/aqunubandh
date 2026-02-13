import {
  TOTAL_EMPLOYEE_ICON,
  TOTAL_EXPENSE_ICON,
  TOTAL_FARM_ICON,
} from "@/lib/images";
import { FaIndianRupeeSign } from "react-icons/fa6";

export const dashboardData = [
  {
    title: "Total Employees",
    value: 1000,
    icon: TOTAL_EMPLOYEE_ICON,
    color: "bg-light-green",
    prefix: null,
  },
  {
    title: "Total Farms",
    value: 750,
    icon: TOTAL_FARM_ICON,
    color: "bg-light-orange",
    prefix: null,
  },
  {
    title: "Total Expense",
    value: 210,
    icon: TOTAL_EXPENSE_ICON,
    color: "bg-light-purple",
    prefix: <FaIndianRupeeSign size={18} className="mt-1.5" />,
  },
];

export const farmsYearOptions = [
  {
    value: "week",
    label: "Week",
  },
  {
    value: "month",
    label: "Month",
  },
  {
    value: "year",
    label: "Year",
  },
];

export const farmsOptions = [
  {
    value: "Ocean Blue Farm",
    label: "Ocean Blue Farm",
  },
  {
    value: "Aqua Harvest",
    label: "Aqua Harvest",
  },
];

function generateMontlyData(data, inputDate) {
  const dateObj = new Date(inputDate);
  const month = dateObj.getMonth();
  const year = dateObj.getFullYear();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthlyData = Array.from({ length: daysInMonth }, (_, i) => ({
    label: (i + 1).toString(),
    value: 0,
  }));
  data.forEach(({ count, day }) => {
    const dayIndex = parseInt(day, 10) - 1;
    if (dayIndex >= 0 && dayIndex < daysInMonth) {
      monthlyData[dayIndex].value = count;
    }
  });
  return monthlyData;
}

export const getFeedRecords = (filter) => {
  if (filter === "week") {
    return [
      { label: "Sunday", value: 1860 },
      { label: "Monday", value: 3050 },
      { label: "Tuesday", value: 2370 },
      { label: "Wednesday", value: 7300 },
      { label: "Thursday", value: 2090 },
      { label: "Friday", value: 1001 },
      { label: "Saturday", value: 2000 },
    ];
  } else if (filter === "month") {
    return generateMontlyData(
      [
        { day: 1, count: 2000 },
        { day: 2, count: 2000 },
        { day: 3, count: 2000 },
        { day: 4, count: 2000 },
        { day: 5, count: 2000 },
        { day: 6, count: 2000 },
        { day: 7, count: 2000 },
        { day: 8, count: 2000 },
        { day: 9, count: 2000 },
        { day: 10, count: 2000 },
        { day: 11, count: 1000 },
        { day: 12, count: 1500 },
        { day: 13, count: 3000 },
        { day: 14, count: 1100 },
        { day: 15, count: 1800 },
        { day: 16, count: 1800 },
        { day: 17, count: 1800 },
        { day: 18, count: 1800 },
        { day: 19, count: 1800 },
        { day: 20, count: 1800 },
        { day: 21, count: 1800 },
        { day: 22, count: 1800 },
        { day: 23, count: 1800 },
        { day: 24, count: 1800 },
        { day: 25, count: 1800 },
        { day: 26, count: 1800 },
        { day: 27, count: 1800 },
        { day: 28, count: 1800 },
        { day: 29, count: 1800 },
        { day: 30, count: 1800 },
        { day: 31, count: 1800 },
      ],
      new Date()
    );
  } else if (filter === "year") {
    return [
      { label: "Jan", value: 25000 },
      { label: "Feb", value: 25000 },
      { label: "Mar", value: 30000 },
      { label: "Apr", value: 40000 },
      { label: "May", value: 38000 },
      { label: "Jun", value: 15000 },
      { label: "Jul", value: 25000 },
      { label: "Aug", value: 35000 },
      { label: "Sep", value: 28000 },
      { label: "Oct", value: 15000 },
      { label: "Nov", value: 50000 },
      { label: "Dec", value: 19000 },
    ];
  }

  return [];
};
