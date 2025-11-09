import ImageWithFallback from "@/components/ImageWithFallback";
import { useEffect } from "react";

export default function Amenities() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal')) as HTMLElement[];
    els.forEach((el, i) => setTimeout(() => el.classList.add('show'), i * 60));
  }, []);
  const amenities = [
    {
      title: "Rooftop Pool",
      desc: "Heated infinity pool with panoramic views.",
      img: "https://images.unsplash.com/photo-1505691723518-36a9b7d6f3b9?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Wellness Spa",
      desc: "Holistic treatments & sauna.",
      img: "https://images.unsplash.com/photo-1541872703-7f3b6c0f2f3c?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Fitness Studio",
      desc: "24/7 gym with modern equipment.",
      img: "https://images.unsplash.com/photo-1554294129-2d1f7e1c9f9f?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Gourmet Dining",
      desc: "Signature restaurant & rooftop bar.",
      img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  return (
    <div className="pt-20">
      <div className="container py-12">
        <h1 className="font-serif text-3xl">Amenities & Services</h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          From wellness to dining, our facilities are crafted to elevate your
          stay.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((a) => (
            <motion.div
              key={a.title}
              className="rounded-2xl overflow-hidden border bg-card"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.18 }}
            >
              <div className="aspect-[4/3]">
                <ImageWithFallback
                  src={a.img}
                  alt={a.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
