"use client";

import { ArrowRight, BedDouble } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function BodyHome() {
  const router = useRouter();

  const rooms = [
    {
      name: "Standard Room",
      slug: "standard-room",
      available: 24,
      image: "/discover/discover_1.webp",
    },
    {
      name: "Deluxe Room",
      slug: "deluxe-room",
      available: 18,
      image: "/discover/discover_4.webp",
    },
    {
      name: "Executive Room",
      slug: "executive-room",
      available: 12,
      image: "/discover/discover_3.webp",
    },
    {
      name: "Suite Room",
      slug: "suite-room",
      available: 6,
      image: "/discover/discover_2.webp",
    },
  ];

  const activities = [
    {
      name: "Fitness Center",
      slug: "fitness-center",
      detail: "Stay in shape during your stay at our modern gym.",
      image: "/activity/activity_1.webp",
    },
    {
      name: "Swimming Pool",
      slug: "swimming-pool",
      detail: "Relax and unwind in our crystal-clear outdoor pool.",
      image: "/activity/activity_2.webp",
    },
    {
      name: "Lounge Bar",
      slug: "lounge-bar",
      detail: "Enjoy crafted cocktails and cozy vibes at our lounge.",
      image: "/activity/activity_3.webp",
    },
    {
      name: "Luxury Spa",
      slug: "luxury-spa",
      detail: "Rejuvenate your body and mind with our premium spa treatments.",
      image: "/activity/activity_4.webp",
    },
  ];

  return (
    <div className="p-5 mt-5 text-black flex flex-col">
      {/* ========== ROOM SECTION ========== */}
      <main>
        <h2 className="font-bold text-2xl">Discover your destination</h2>
        <span className="text-zinc-500 text-sm">
          Explore our range of property types for every traveler's preference.
        </span>
      </main>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
        {rooms.map((room) => (
          <div key={room.slug} className="flex flex-col gap-4">
            <div className="relative w-full h-46">
              <Image
                fill
                src={room.image}
                alt={room.name}
                className="object-cover bg-center rounded-lg"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-2">
                <h2 className="font-bold text-xl">{room.name}</h2>
                <span className="flex items-center text-sm text-zinc-500 gap-2">
                  <BedDouble size={18} />
                  {room.available} available
                </span>
              </div>
              <ArrowRight
                size={30}
                onClick={() => router.push(`/room/${room.slug}`)}
                className="p-1 rounded-full text-zinc-400 cursor-pointer bg-zinc-100 hover:bg-zinc-200/90"
              />
            </div>
          </div>
        ))}
      </div>

      {/* ========== ACTIVITY SECTION ========== */}
      <section className="mt-20">
        <h2 className="font-bold text-2xl">Things to do during your stay</h2>
        <span className="text-zinc-500 text-sm">
          Discover exciting activities and experiences nearby.
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10">
          {activities.map((act) => (
            <div key={act.slug} className="flex flex-col gap-4">
              <div className="relative w-full h-46">
                <Image
                  fill
                  src={act.image}
                  alt={act.name}
                  className="object-cover bg-center rounded-lg"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <h2 className="font-bold text-lg">{act.name}</h2>
                  <span className="text-sm text-zinc-500 w-64">
                    {act.detail}
                  </span>
                </div>
                <ArrowRight
                  size={28}
                  onClick={() => router.push(`/activity/${act.slug}`)}
                  className="p-1 rounded-full text-zinc-400 cursor-pointer bg-zinc-100 hover:bg-zinc-200/90"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== CONTACT CTA SECTION ========== */}
      <section
        className="relative mt-10 flex flex-col lg:flex-row items-center justify-between rounded-lg overflow-hidden text-white"
        style={{
          backgroundImage: "url('/bg_home.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        {/* Overlay ดำบางๆ */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* ซ้าย: ภาพ */}
        <div className="relative w-full lg:w-1/2 h-[350px]">
          <Image
            fill
            src="/bg_home.webp"
            alt="Contact Background"
            className="object-cover rounded-lg"
          />
        </div>

        {/* ขวา: ข้อความ + ปุ่ม */}
        <div className="relative w-full lg:w-1/2 p-10 flex flex-col gap-5 z-10">
          <h2 className="text-4xl font-bold">Plan your next stay with us</h2>
          <p className="text-zinc-200 text-lg">
            Contact our team to get the best offers and personalized service.
          </p>
          <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold w-fit mt-2">
            Contact Us <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
