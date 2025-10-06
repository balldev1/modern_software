import {
  CalendarDays,
  CircleChevronDown,
  MapPin,
  MoveRight,
  User2Icon,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function SearchHeader() {
  // เก็บ config ของช่อง input แต่ละช่องไว้ใน array
  const searchFields = [
    {
      label: "Location",
      placeholder: "Find location",
      leftIcon: MapPin,
      rightIcon: CircleChevronDown,
    },
    {
      label: "Check-in and Check-out Date",
      placeholder: "Add dates",
      leftIcon: CalendarDays,
      rightIcon: CircleChevronDown,
    },
    {
      label: "Guests and Rooms",
      placeholder: "2 Adults, 1 Room",
      leftIcon: User2Icon,
      rightIcon: CircleChevronDown,
    },
  ];

  return (
    <div>
      <div
        className="relative rounded-b-2xl h-[100vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('/bg_home.webp')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}>
        {/* Hero Text + Search */}
        <div className="absolute flex flex-col gap-5 px-40 p-5 w-full bottom-10 left-0 text-white text-3xl font-bold z-10">
          <h2 className="text-6xl font-semibold">Find Your Best Staycation</h2>

          {/* Search Box */}
          <div className="bg-white rounded-lg shadow p-5">
            <div className="grid grid-cols-3 gap-5">
              {searchFields.map((field, index) => {
                const LeftIcon = field.leftIcon;
                const RightIcon = field.rightIcon;

                return (
                  <div key={index} className="grid w-full items-center gap-3">
                    <label className="text-sm text-zinc-900">
                      {field.label}
                    </label>
                    <div className="relative flex items-center">
                      <LeftIcon
                        size="18"
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                      />
                      <Input
                        disabled
                        type="text"
                        placeholder={field.placeholder}
                        className="pl-10"
                      />
                      <RightIcon
                        size="18"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Filter + Button */}
            <div className="text-black text-sm mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                Filter :
                {["2 Guest", "1 Room", "3 Guest 2 Room"].map((f, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    className={`rounded-full cursor-pointer ${
                      i === 0 ? "bg-zinc-100" : ""
                    }`}>
                    {f}
                  </Button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2 md:flex-row">
                <Button className="w-30 cursor-pointer flex items-center gap-2">
                  Search
                  <MoveRight />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
