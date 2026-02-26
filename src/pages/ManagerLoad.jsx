import { executiveStats } from "../data/aggregatedData";

export default function ManagerLoad() {
  const managers = executiveStats.managerLoad;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">
        Manager / Unit Leave Load
      </h3>

      {Object.entries(managers).map(([manager, value]) => (
        <div key={manager} className="flex justify-between py-2 border-b text-slate-700">
          <span>Team {manager}</span>
          <span className="font-semibold">{value} days</span>
        </div>
      ))}
    </div>
  );
}