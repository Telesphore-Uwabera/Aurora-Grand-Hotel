import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

export default function Amenities() {
  useReveal({ stagger: 70 });
  const amenities = [
    {
      title: "Rooftop Pool",
      desc: "Heated infinity pool with panoramic views.",
      img: "https://images.pexels.com/photos/250701/pexels-photo-250701.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    },
    {
      title: "Wellness Spa",
      desc: "Holistic treatments & sauna.",
      img: "https://images.pexels.com/photos/4109707/pexels-photo-4109707.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    },
    {
      title: "Fitness Studio",
      desc: "24/7 gym with modern equipment.",
      img: "https://images.pexels.com/photos/949129/pexels-photo-949129.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    },
    {
      title: "Gourmet Dining",
      desc: "Signature restaurant & rooftop bar.",
      img: "https://images.pexels.com/photos/5531552/pexels-photo-5531552.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    },
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-emerald-50 via-white to-emerald-100">
        <div className="container py-12">
          <div className="reveal" data-reveal-order="0">
            <span className="text-xs font-semibold uppercase tracking-[0.45em] text-emerald-500">
              Amenities & wellbeing
            </span>
            <h1 className="mt-2 font-serif text-4xl text-emerald-900 md:text-5xl">
              Elevate every moment of your stay.
            </h1>
            <p className="mt-2 max-w-xl text-emerald-700">
              From wellness to dining, our facilities are crafted to elevate your stay with
              restorative rituals and sensory delights.
            </p>
          </div>

          <div
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 reveal"
            data-reveal-order="1"
          >
            {amenities.map((a, index) => (
              <div
                key={a.title}
                className="reveal overflow-hidden rounded-3xl border border-emerald-200 bg-white/80 p-4 shadow transition duration-300 hover:-translate-y-1 hover:bg-white"
                data-reveal-order={`1.${index}`}
              >
                <div className="overflow-hidden rounded-2xl">
                  <ImageWithFallback
                    src={a.img}
                    alt={a.title}
                    className="h-40 w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-emerald-900">{a.title}</h3>
                  <p className="mt-1 text-sm text-emerald-700">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
