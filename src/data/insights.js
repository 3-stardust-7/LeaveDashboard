import { executiveStats } from "./aggregatedData";

export const generateInsights = () => {
  const insights = [];

  const {
    totalDays,
    pendingRate,
    leaveDistribution,
    managerLoad,
  } = executiveStats;

  // 🔹 Concentration Risk (Manager Load)
  const managerEntries = Object.entries(managerLoad);

  if (managerEntries.length > 0) {
    const [topManager, topLoad] = managerEntries.sort(
      (a, b) => b[1] - a[1]
    )[0];

    const percentage = ((topLoad / totalDays) * 100).toFixed(1);

    if (percentage > 30) {
      insights.push(
        ` Concentration Risk: ${percentage}% of total leave days are under ${topManager}.`
      );
    }
  }

  // 🔹 Leave Pattern Alert
  if (leaveDistribution["SL"] && leaveDistribution["SL"] > 5) {
    insights.push(
      `Pattern Alert: Sick Leave (SL) is unusually high this month.`
    );
  }

  // 🔹 Pending Warning
  if (pendingRate > 20) {
    insights.push(
      ` Approval Bottleneck: ${pendingRate}% of leave requests are still pending.`
    );
  }

  // Default message
  if (insights.length === 0) {
    insights.push(" No major leave risks detected this month.");
  }

  return insights;
};