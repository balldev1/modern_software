"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function SpaDashboardPage() {
  // Mockup data
  const spaStats = [
    { category: "Total Appointments", count: 45 },
    { category: "Revenue Today", count: 3200 },
    { category: "Available Therapists", count: 8 },
  ];

  const COLORS = ["#3b82f6", "#f59e0b", "#10b981"];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Spa Dashboard</h1>
      <p className="text-gray-600 mb-6">
        ภาพรวมการจองสปา ยอดขาย และสถานะบริการ
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        {spaStats.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-zinc-100 rounded shadow text-center">
            {item.category}: {item.count}
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      <div className="w-full h-64 bg-zinc-50 p-4 rounded shadow mb-10">
        <h2 className="mb-2 font-semibold">Spa Overview</h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spaStats}
              dataKey="count"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label>
              {spaStats.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="w-full h-64 bg-zinc-50 p-4 rounded shadow">
        <h2 className="mb-2 font-semibold">Spa Stats Bar Chart</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={spaStats}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
