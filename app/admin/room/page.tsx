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

export default function RoomDashboardPage() {
  // Mockup data
  const roomStatus = [
    { status: "Available", count: 20 },
    { status: "Booked", count: 12 },
    { status: "Maintenance", count: 3 },
  ];

  const COLORS = ["#34d399", "#f59e0b", "#f87171"];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Room Dashboard</h1>
      <p className="text-gray-600 mb-6">
        ภาพรวมสถานะห้องทั้งหมด เช่น ห้องว่าง / ถูกจอง / ปิดปรับปรุง
      </p>

      {/* Status Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="p-4 bg-zinc-100 rounded shadow">
          Available Rooms: {roomStatus[0].count}
        </div>
        <div className="p-4 bg-zinc-100 rounded shadow">
          Booked Rooms: {roomStatus[1].count}
        </div>
        <div className="p-4 bg-zinc-100 rounded shadow">
          Maintenance: {roomStatus[2].count}
        </div>
      </div>

      {/* Pie Chart */}
      <div className="w-full h-64 bg-zinc-50 p-4 rounded shadow">
        <h2 className="mb-2 font-semibold">Room Status Distribution</h2>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={roomStatus}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label>
              {roomStatus.map((entry, index) => (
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

      {/* Optional Bar Chart for more detail */}
      <div className="w-full h-64 bg-zinc-50 p-4 rounded shadow mt-10">
        <h2 className="mb-2 font-semibold">Room Status Bar Chart</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={roomStatus}
            margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <XAxis dataKey="status" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
