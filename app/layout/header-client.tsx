"use client";

import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";

export default function HeaderClient() {
  const router = useRouter();
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/" },
    { name: "Service", path: "/" },
    { name: "Member", path: "/" },
  ];

  return (
    <div className="flex px-10 p-5 text-white z-50 bg-zinc-900/50 fixed w-full justify-between items-center">
      {/* โลโก้ */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => router.push("/")}>
        <h2 className="text-lg font-semibold hover:text-yellow-400">
          Old Trafford Resort & Spa
        </h2>
      </div>

      {/* เมนู */}
      <div className="flex gap-10 items-center">
        {navItems.map((item) => (
          <h2
            key={item.name}
            onClick={() => router.push(item.path)}
            className="text-lg font-bold cursor-pointer hover:text-yellow-400 transition-colors duration-300 capitalize">
            {item.name}
          </h2>
        ))}

        {/* ปุ่ม Sign In */}
        <Button
          variant="outline"
          className="text-black cursor-pointer"
          onClick={() => router.push("/admin")}>
          Admin
        </Button>
      </div>
    </div>
  );
}
