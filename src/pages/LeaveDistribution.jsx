import { executiveStats } from "../data/aggregatedData";

export default function LeaveDistribution() {
  const distribution = executiveStats.leaveDistribution;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">
        Leave Type Breakdown
      </h3>

      {Object.entries(distribution).map(([type, value]) => (
        <div key={type} className="mb-4">
          <div className="flex justify-between text-sm text-slate-600 mb-1">
            <span>{type}</span>
            <span>{value} days</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full"
              style={{ width: `${value * 5}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}