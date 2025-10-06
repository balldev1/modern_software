"use client";

import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, Users, PlusCircle, Settings } from "lucide-react";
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

export default function ManageAdminPage() {
  const router = useRouter();
  const pathname = usePathname();

  const sidebarItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    { name: "All Admins", icon: Users, path: "/admin/admins" },
    { name: "Add New Admin", icon: PlusCircle, path: "/admin/admins/add" },
    { name: "Settings", icon: Settings, path: "/admin/admins/settings" },
  ];

  const admins = [
    {
      name: "John Doe",
      email: "john@example.com",
      role: "Super Admin",
      logins: 45,
    },
    {
      name: "Jane Smith",
      email: "jane@example.com",
      role: "Admin",
      logins: 32,
    },
    { name: "Bob Lee", email: "bob@example.com", role: "Admin", logins: 27 },
    {
      name: "Alice Wong",
      email: "alice@example.com",
      role: "Admin",
      logins: 19,
    },
    {
      name: "Michael Tan",
      email: "michael@example.com",
      role: "Super Admin",
      logins: 52,
    },
  ];

  // Mockup chart data
  const monthlyLogins = [
    { month: "Jan", logins: 120 },
    { month: "Feb", logins: 98 },
    { month: "Mar", logins: 150 },
    { month: "Apr", logins: 130 },
    { month: "May", logins: 170 },
    { month: "Jun", logins: 90 },
  ];

  const roleDistribution = [
    { role: "Super Admin", count: 2 },
    { role: "Admin", count: 3 },
  ];

  const activeStatus = [
    { status: "Active", count: 4 },
    { status: "Inactive", count: 1 },
  ];

  const COLORS = ["#4f46e5", "#facc15", "#ec4899", "#10b981"];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="bg-zinc-900 w-64 fixed top-0 bottom-0 text-white p-6 pt-20">
        <div className="flex pt-2 flex-col gap-3">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                onClick={() => router.push(item.path)}
                className={`flex items-center gap-3 px-4 py-2 rounded-md cursor-pointer transition-all duration-200 ${
                  isActive
                    ? "bg-zinc-700 text-yellow-400"
                    : "hover:bg-zinc-800 hover:text-yellow-300"
                }`}>
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1  ml-64 bg-white p-10 pt-24">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
        <p className="text-gray-600 mb-6">
          ภาพรวมการใช้งาน Admin: Logins และข้อมูลผู้ดูแลระบบ
        </p>
        <div className="grid gap-5 grid-cols-3">
          {/* Chart 1: Admin Logins */}
          <div className="w-full h-64 pb-10 bg-zinc-50 p-4 rounded shadow">
            <h2 className="mb-2 font-semibold">Logins per Admin</h2>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={admins}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="logins" fill="#4f46e5" name="Logins" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 2: Monthly Logins */}
          <div className="w-full h-64 pb-10 bg-zinc-50 p-4 rounded shadow">
            <h2 className="mb-2 font-semibold">Monthly Logins</h2>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyLogins}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="logins" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 3: Role Distribution */}
          <div className="w-full h-64 pb-10 bg-zinc-50 p-4 rounded shadow">
            <h2 className="mb-2 font-semibold">Role Distribution</h2>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roleDistribution}
                  dataKey="count"
                  nameKey="role"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#34d399"
                  label>
                  {roleDistribution.map((entry, index) => (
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
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-5">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-zinc-100">
              <tr>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Role</th>
                <th className="px-4 py-2 border">Logins</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin.email}>
                  <td className="px-4 py-2 border">{admin.name}</td>
                  <td className="px-4 py-2 border">{admin.email}</td>
                  <td className="px-4 py-2 border">{admin.role}</td>
                  <td className="px-4 py-2 border">{admin.logins}</td>
                  <td className="px-4 py-2 border flex gap-2">
                    <button className="px-2 py-1 bg-blue-500 text-white rounded">
                      Edit
                    </button>
                    <button className="px-2 py-1 bg-red-500 text-white rounded">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
