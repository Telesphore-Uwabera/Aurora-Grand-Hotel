import { RoomCard } from "@/components/RoomCard";
import ImageWithFallback from "@/components/ImageWithFallback";
import { useEffect } from "react";

export default function Rooms() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll(".reveal"),
    ) as HTMLElement[];
    els.forEach((el, i) => setTimeout(() => el.classList.add("show"), i * 60));
  }, []);
  const rooms = [
    {
      title: "Deluxe King Room",
      price: "$189",
      image:
        "https://images.unsplash.com/photo-1501117716987-c8e2a3a67cc1?q=80&w=1935&auto=format&fit=crop",
      features: ["King bed", "Rainfall shower", "City view", '55" 4K TV'],
    },
    {
      title: "Signature Suite",
      price: "$299",
      image:
        "https://images.unsplash.com/photo-1505692794403-34d4982efd9c?q=80&w=2070&auto=format&fit=crop",
      features: [
        "Separate lounge",
        "Free minibar",
        "Soaking tub",
        "Corner skyline view",
      ],
    },
    {
      title: "Superior Twin",
      price: "$169",
      image:
        "https://images.unsplash.com/photo-1551882547-ffb8f7b9d2a0?q=80&w=2070&auto=format&fit=crop",
      features: [
        "Two twin beds",
        "Workspace",
        "Walk-in shower",
        "Streaming-ready TV",
      ],
    },
    {
      title: "Executive Suite",
      price: "$349",
      image:
        "https://images.unsplash.com/photo-1505691723518-36a9b7d6f3b9?q=80&w=2070&auto=format&fit=crop",
      features: [
        "Living area",
        "City skyline view",
        "Private check-in",
        "Complimentary breakfast",
      ],
    },
  ];

  return (
    <div className="pt-20">
      <div className="container py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl">Rooms & Suites</h1>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Choose from comfortably designed rooms and suites tailored to both
              leisure and business travelers. Each room includes premium
              amenities and thoughtful touches.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 reveal">
          {rooms.map((r) => (
            <RoomCard
              key={r.title}
              image={r.image}
              title={r.title}
              price={r.price}
              features={r.features}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
