import ImageWithFallback from "@/components/ImageWithFallback";
import useReveal from "@/hooks/use-reveal";

const gallerySections = [
  {
    title: "Suites & Rooms",
    description: "Elegant interiors with bespoke furnishings, natural textures, and panoramic cityscapes.",
    images: [
      "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      "https://images.pexels.com/photos/210265/pexels-photo-210265.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      "https://images.pexels.com/photos/6587862/pexels-photo-6587862.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    ],
  },
  {
    title: "Wellness & Leisure",
    description: "Immersive spa journeys, a glass-enclosed fitness studio, and rooftop infinity pool vistas.",
    images: [
      "https://images.pexels.com/photos/3835687/pexels-photo-3835687.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      "https://images.pexels.com/photos/1122404/pexels-photo-1122404.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      "https://images.pexels.com/photos/4587997/pexels-photo-4587997.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    ],
  },
  {
    title: "Gastronomy & Gatherings",
    description: "Signature dining rooms, ambient lounges, and bespoke setups for celebrations of every scale.",
    images: [
      "https://images.pexels.com/photos/3298189/pexels-photo-3298189.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      "https://images.pexels.com/photos/5531556/pexels-photo-5531556.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
      "https://images.pexels.com/photos/5563470/pexels-photo-5563470.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1066&dpr=1",
    ],
  },
];

export default function Gallery() {
  useReveal({ stagger: 60 });

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-slate-50 via-white to-blue-100 py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl space-y-4 reveal" data-reveal-order="0">
            <p className="text-xs uppercase tracking-[0.45em] text-blue-500">Gallery</p>
            <h1 className="font-serif text-4xl text-slate-900 md:text-5xl">
              Visual Stories of Aurora Grand
            </h1>
            <p className="text-slate-600">
              Explore curated moments from our hotel—captured by renowned photographers and our
              in-house team. Hover to reveal details and plan the stay that suits your style.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-blue-100 via-white to-indigo-200 py-16 md:py-24">
        <div className="container space-y-16">
          {gallerySections.map((section, sectionIndex) => (
            <div
              key={section.title}
              className="space-y-6 reveal"
              data-reveal-order={sectionIndex + 1}
            >
              <div className="space-y-1">
                <h2 className="font-serif text-3xl text-slate-900">{section.title}</h2>
                <p className="text-slate-600">{section.description}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {section.images.map((image, imageIndex) => (
                  <figure
                    key={image}
                    className="group relative overflow-hidden rounded-3xl border border-indigo-200 bg-white/80 shadow-md transition hover:-translate-y-2 hover:bg-white"
                    data-reveal-order={`${sectionIndex + 1}.${imageIndex}`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${section.title} ${imageIndex + 1}`}
                      className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-6 px-4 pb-4 text-sm text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {section.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-blue-500/30 bg-slate-900/80 p-8 text-white shadow-xl reveal" data-reveal-order="4">
            <h3 className="font-serif text-2xl">Media & Press Requests</h3>
            <p className="mt-3 text-slate-300">
              Access high-resolution imagery, logos, and brand guidelines through our media library. Our team is available for collaborations and editorial features.
            </p>
            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <p>• Curated press kit with key visuals and hotel facts</p>
              <p>• On-location filming and photography permissions</p>
              <p>• Interviews with our leadership and culinary team</p>
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-blue-900/90 to-blue-600/70 p-8 text-white reveal" data-reveal-order="5">
            <h3 className="font-serif text-2xl">Share Your Stay</h3>
            <p className="mt-3 text-white/85">
              Tag your memories with <strong>#AuroraGrandMoments</strong> for a chance to be featured. Each month we highlight captured experiences from our guests.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li>• Monthly spotlight with exclusive rewards</li>
              <li>• Instagram & TikTok live takeovers with creators</li>
              <li>• Collaborative editorials with travel photographers</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

