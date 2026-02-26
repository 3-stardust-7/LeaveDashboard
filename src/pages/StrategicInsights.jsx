import { generateInsights } from "../data/insights";

const StrategicInsights = () => {
  const insights = generateInsights();

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold mb-3">
        Strategic Insights
      </h3>

      <ul className="space-y-2 text-sm text-gray-700">
        {insights.map((insight, index) => (
          <li key={index} className="bg-gray-50 p-2 rounded-md">
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StrategicInsights;