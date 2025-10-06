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

export default function SwimmingDashboardPage() {
  // Mockup data
  const swimmingStats = [
    { category: "Active Users Today", count: 35 },
    { category: "Maintenance Issues", count: 0 },
    { category: "Upcoming Classes", count: 5 },
  ];

  const COLORS = ["#3b82f6", "#f87171", "#f59e0b"];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Swimming Dashboard</h1>
      <p className="text-gray-600 mb-6">
        ภาพรวมสระ เช่น จำนวนผู้ใช้ต่อวัน และสถานะการบำรุงรักษา
      </p>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        {swimmingStats.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-zinc-100 rounded shadow text-center">
            {item.category}: {item.count}
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      <div className="w-full h-64 bg-zinc-50 p-4 rounded shadow mb-10">
        <h2 className="mb-2 font-semibold">Swimming Overview</h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={swimmingStats}
              dataKey="count"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label>
              {swimmingStats.map((entry, index) => (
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
      <div className="w-full h-64 bg-zinc-50 p-4 pb-10 rounded shadow">
        <h2 className="mb-2 font-semibold">Swimming Stats Bar Chart</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={swimmingStats}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
