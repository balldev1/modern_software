"use client";
import { use } from "react";
import Image from "next/image";

const activities = [
  {
    slug: "fitness-center",
    name: "Fitness Center",
    image: "/activity/activity_1.webp",
    desc: "Stay in shape during your stay at our modern gym.",
  },
  {
    slug: "swimming-pool",
    name: "Swimming Pool",
    image: "/activity/activity_2.webp",
    desc: "Relax and unwind in our crystal-clear outdoor pool.",
  },
  {
    slug: "lounge-bar",
    name: "Lounge Bar",
    image: "/activity/activity_3.webp",
    desc: "Enjoy crafted cocktails and cozy vibes at our elegant lounge.",
  },
  {
    slug: "luxury-spa",
    name: "Luxury Spa",
    image: "/activity/activity_4.webp",
    desc: "Rejuvenate your body and mind with our premium spa treatments.",
  },
];

export default function ActivityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  console.log(slug);
  const act = activities.find((a) => a.slug === slug);

  if (!act) return <div className="p-10 text-center">Activity not found</div>;

  return (
    <div className="p-10 pt-30 flex flex-col gap-6">
      <h1 className="text-3xl font-bold">{act.name}</h1>
      <div className="relative w-full h-[400px]">
        <Image
          src={act.image}
          alt={act.name}
          fill
          className="object-cover rounded-lg"
        />
      </div>
      <p className="text-zinc-700 text-lg max-w-2xl">{act.desc}</p>
    </div>
  );
}
