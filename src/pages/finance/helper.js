export const financeData = [
  { id: 1, price: "0", label: "100C" },
  { id: 2, price: "0", label: "90C" },
  { id: 3, price: "0", label: "80C" },
  { id: 4, price: "0", label: "70C" },
  { id: 5, price: "0", label: "60C" },
  { id: 6, price: "0", label: "48C-50C" },
  { id: 7, price: "0", label: "46C-47C" },
  { id: 8, price: "0", label: "43C-45C" },
  { id: 9, price: "0", label: "38C-40C" },
  { id: 10, price: "0", label: "36C-37C" },
  { id: 11, price: "0", label: "33C-35C" },
  { id: 12, price: "0", label: "28C-30C" },
  { id: 13, price: "0", label: "27C" },
  { id: 14, price: "0", label: "26C" },
  { id: 15, price: "0", label: "25C" },
];

export const breadCrumbItems = [
  { label: "Finance", href: "/finance" },
  { label: "Update Price" },
];

export const formatLabel = (item) => {
  if (item.titleTo === 0) {
    return `${item.titleFrom}C`;
  }
  return `${item.titleFrom}C-${item.titleTo}C`;
};
