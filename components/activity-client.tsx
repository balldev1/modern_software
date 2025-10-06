// components/activity-client.tsx
"use client";
import Image from "next/image";

const activities = [
  {
    slug: "fitness-center",
    name: "Fitness Center",
    image: "/activity/activity_1.webp",
    desc: "Stay in shape.",
  },
  {
    slug: "swimming-pool",
    name: "Swimming Pool",
    image: "/activity/activity_2.webp",
    desc: "Relax and unwind.",
  },
  {
    slug: "lounge-bar",
    name: "Lounge Bar",
    image: "/activity/activity_3.webp",
    desc: "Enjoy crafted cocktails.",
  },
  {
    slug: "luxury-spa",
    name: "Luxury Spa",
    image: "/activity/activity_4.webp",
    desc: "Premium spa treatments.",
  },
];

interface Props {
  slug: string;
}

export default function ActivityClient({ slug }: Props) {
  const act = activities.find((a) => a.slug === slug);
  if (!act) return <div className="p-10 text-center">Activity not found</div>;

  return (
    <div className="p-10 flex flex-col gap-6">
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
