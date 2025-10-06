"use client";

import { useRouter, usePathname } from "next/navigation";
import { LayoutDashboard, Users, PlusCircle, Settings } from "lucide-react";

const sidebarItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { name: "All Admins", icon: Users, path: "/admin/admins" },
  { name: "Add New Admin", icon: PlusCircle, path: "/admin/admins/add" },
  { name: "Settings", icon: Settings, path: "/admin/admins/settings" },
];

export default function AdminsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="bg-zinc-900 w-64 fixed top-16 bottom-0 text-white p-6">
          <div className="flex flex-col gap-3">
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
        <main className="flex-1 ml-64 bg-white p-10 pt-24">{children}</main>
      </div>
    </>
  );
}
