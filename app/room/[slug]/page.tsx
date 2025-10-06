import { Button } from "@/components/ui/button";
import { User2 } from "lucide-react";
import Image from "next/image";
import { use } from "react";

// จำลองข้อมูล (ในอนาคตคุณอาจดึงจาก DB)
const rooms = [
  {
    slug: "standard-room",
    name: "Standard Room",
    image: "/discover/discover_1.webp",
    desc: `A comfortable room with essential amenities and cozy space.
Perfect for solo travelers or couples looking for a relaxing stay.
Includes free Wi-Fi, air conditioning, and a private bathroom.
Enjoy a scenic view of the city or garden from your window.
Ideal choice for short stays with convenience and comfort.`,
    available: 5,
    maxGuests: 2,
  },
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    image: "/discover/discover_4.webp",
    desc: `Spacious room with premium features and modern design.
Perfect for families or small groups who enjoy extra space.
Equipped with a king-size bed, work desk, and minibar.
Offers a balcony with city or poolside views.
Combines luxury and comfort for an unforgettable stay.`,
    available: 3,
    maxGuests: 3,
  },
  {
    slug: "executive-room",
    name: "Executive Room",
    image: "/discover/discover_3.webp",
    desc: `Ideal for business travelers seeking comfort and convenience.
Features a comfortable work area and high-speed internet access.
Includes complimentary breakfast and access to the executive lounge.
Modern décor with stylish furnishings for a professional feel.
Designed to provide efficiency, relaxation, and privacy during your stay.`,
    available: 2,
    maxGuests: 2,
  },
  {
    slug: "suite-room",
    name: "Suite Room",
    image: "/discover/discover_2.webp",
    desc: `Luxurious suite with separate living area and stunning view.
Perfect for families or couples seeking an indulgent experience.
Features a spacious bedroom, lounge area, and premium amenities.
Includes personalized services and exclusive access to hotel facilities.
Experience ultimate comfort, elegance, and breathtaking scenery.`,
    available: 1,
    maxGuests: 4,
  },
];

export default function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const room = rooms.find((r) => r.slug === slug);

  if (!room) return <div className="p-10 text-center">Room not found</div>;

  return (
    <div className="p-10 pt-30 flex flex-col gap-5">
      {/* Room Name */}
      <h1 className="text-3xl font-bold">{room.name}</h1>

      <div className="relative w-full h-[400px] rounded-lg overflow-hidden">
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover rounded-lg"
        />
      </div>
      <div>
        <h2 className="text-2xl font-bold">Old Trafford Resort & Spa</h2>
        <p className="text-zinc-500 text-sm mt-2">{room.desc}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col gap-2 p-5 bg-zinc-100 rounded-lg w-full md:w-1/4">
          <h3 className="font-semibold">Availability</h3>
          <p>{room.available} rooms available</p>
        </div>

        <div className="flex flex-col gap-2 p-5 bg-zinc-100 rounded-lg w-full md:w-1/4">
          <h3 className="font-semibold">Max Guests</h3>
          <p className="flex items-center gap-2">
            <User2 size={18} /> {room.maxGuests} guests
          </p>
        </div>

        <div className="flex flex-col gap-2 p-5 bg-zinc-100 rounded-lg w-full md:w-1/2">
          <h3 className="font-semibold">Select Dates</h3>
          <div className="flex gap-4">
            <input type="date" className="border p-2 rounded w-full" />
            <input type="date" className="border p-2 rounded w-full" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <label className="font-semibold">Guests:</label>
        <input
          type="number"
          min={1}
          max={room.maxGuests}
          className="border rounded p-2 w-20"
        />
      </div>

      <div>
        <Button className="bg-yellow-400 cursor-pointer hover:bg-yellow-500 text-black font-semibold">
          Book Now
        </Button>
      </div>
    </div>
  );
}
