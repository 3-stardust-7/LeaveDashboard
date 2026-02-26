import { executiveStats } from "../data/aggregatedData";

export default function ExecutiveSummary() {
  return (
    <div className="grid grid-cols-3 gap-6 mb-8">
      <Card title="Total Man-Days Lost" value={executiveStats.totalDays} />
      <Card title="Avg Leave per Employee" value={`${executiveStats.avgLeave} days`} />
      <Card title="Pending Approval Rate" value={`${executiveStats.pendingRate}%`} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <p className="text-slate-500 text-sm">{title}</p>
      <h2 className="text-3xl font-bold text-slate-800 mt-2">{value}</h2>
    </div>
  );
}