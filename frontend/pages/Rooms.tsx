import { RoomCard } from "@/components/RoomCard";
import useReveal from "@/hooks/use-reveal";

export default function Rooms() {
  useReveal({ stagger: 70 });
  const rooms = [
    {
      title: "Deluxe King Room",
      price: "$189",
      slug: "deluxe-king-room",
      image:
        "https://images.pexels.com/photos/6585753/pexels-photo-6585753.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      features: ["King bed", "Rainfall shower", "City view", '55" 4K TV'],
    },
    {
      title: "Signature Suite",
      price: "$299",
      slug: "signature-suite",
      image:
        "https://images.pexels.com/photos/2081537/pexels-photo-2081537.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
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
      slug: "superior-twin",
      image:
        "https://images.pexels.com/photos/6585765/pexels-photo-6585765.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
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
      slug: "executive-suite",
      image:
        "https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      features: [
        "Living area",
        "City skyline view",
        "Private check-in",
        "Complimentary breakfast",
      ],
    },
    {
      title: "Skyline Penthouse",
      price: "$489",
      slug: "skyline-penthouse",
      image:
        "https://images.pexels.com/photos/260689/pexels-photo-260689.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      features: [
        "Private rooftop terrace",
        "Outdoor soaking tub",
        "Entertainment lounge",
        "Dedicated butler service",
      ],
    },
    {
      title: "Family Retreat Suite",
      price: "$309",
      slug: "family-retreat-suite",
      image:
        "https://images.pexels.com/photos/392762/pexels-photo-392762.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      features: [
        "Connecting bedrooms",
        "Kids welcome kit",
        "Spacious living area",
        "Complimentary board games",
      ],
    },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-100">
        <div className="container py-12">
          <div className="flex items-center justify-between reveal" data-reveal-order="0">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.45em] text-indigo-500">
                Aurora accommodation
              </span>
              <h1 className="font-serif text-4xl text-slate-900 md:text-5xl">Rooms & Suites</h1>
              <p className="mt-2 text-slate-600">
                Choose from comfortably designed rooms and suites tailored to both leisure and
                business travelers. Each room includes premium amenities and thoughtful touches.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((r, index) => (
              <div
                key={r.title}
                id={r.slug}
                className="reveal"
                data-reveal-order={index + 1}
              >
                <RoomCard
                  image={r.image}
                  title={r.title}
                  price={r.price}
                  features={r.features}
                  className="bg-white/85"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
