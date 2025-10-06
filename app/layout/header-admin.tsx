"use client";

import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function HeaderAdmin() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: "Admin Room", path: "/admin" },
    { name: "Reserve Room", path: "/admin/room" },
    { name: "Fitness Center", path: "/admin/fitness" },
    { name: "Swimming Pool", path: "/admin/swimming" },
    { name: "LoungeBar", path: "/admin/bar" },
    { name: "Luxury Spa", path: "/admin/spa" },
  ];

  return (
    <div className="flex px-10 p-5 bg-white z-50 fixed w-full justify-between items-center shadow">
      {/* โลโก้ */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => router.push("/")}>
        <h2 className="text-md font-semibold text-zinc-800 hover:text-zinc-900">
          Management Old Trafford Resort & Spa
        </h2>
      </div>

      {/* เมนู */}
      <div className="flex gap-8 items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.path; // ✅ เช็คว่าตรง path ปัจจุบันไหม
          return (
            <h2
              key={item.name}
              onClick={() => router.push(item.path)}
              className={`text-sm cursor-pointer transition-all duration-300 pb-1 
                ${
                  isActive
                    ? "border-b-[1px] font-semibold  border-dashed border-zinc-800 text-zinc-800"
                    : "text-zinc-600 "
                }`}>
              {item.name}
            </h2>
          );
        })}
      </div>
    </div>
  );
}
