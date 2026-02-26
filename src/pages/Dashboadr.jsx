import StrategicInsights from "./StrategicInsights";
import ExecutiveSummary from "./ExecutiveSummary";
import LeaveDistribution from "./LeaveDistribution";
import ManagerLoad from "./ManagerLoad";

export default function Dashboard() {
  return (
    <>
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-900 text-white p-6">
        <h2 className="text-xl font-bold mb-8">HR Insights</h2>
        <nav className="space-y-4">
          <div className="font-medium text-indigo-200">
            Executive Overview
          </div>
          <div className="opacity-50">Department Analytics</div>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">
            Monthly Leave Snapshot
          </h1>
          <div className="text-slate-500">February 2026</div>
        </header>

        <ExecutiveSummary />
        <LeaveDistribution />
        <ManagerLoad />
        <StrategicInsights />

      </main>
    </div>
    </>
  );
}