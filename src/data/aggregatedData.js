import { rawLeaveData } from "./rawLeaveData";

// Filter February 2026
const febData = rawLeaveData.filter(
  (item) => item["Month"] === "February" && item["Year"] === 2026
);

// TOTAL DAYS
const totalDays = febData.reduce(
  (sum, item) => sum + Number(item["Total Days"]),
  0
);

// UNIQUE EMPLOYEES
const uniqueEmployees = new Set(
  febData.map((item) => item["Employee ID"])
);

const avgLeave = uniqueEmployees.size
  ? (totalDays / uniqueEmployees.size).toFixed(2)
  : 0;

// PENDING RATE
const pendingCount = febData.filter(
  (item) => item["Status"] === "Pending"
).length;

const pendingRate = febData.length
  ? ((pendingCount / febData.length) * 100).toFixed(1)
  : 0;

// LEAVE TYPE DISTRIBUTION
const leaveDistribution = febData.reduce((acc, item) => {
  const type = item["Leave Type"];
  acc[type] = (acc[type] || 0) + Number(item["Total Days"]);
  return acc;
}, {});

// MANAGER LOAD
const managerLoad = febData.reduce((acc, item) => {
  const manager = item["Manager Name"];
  acc[manager] =
    (acc[manager] || 0) + Number(item["Total Days"]);
  return acc;
}, {});

export const executiveStats = {
  totalDays,
  avgLeave,
  pendingRate,
  leaveDistribution,
  managerLoad,
};