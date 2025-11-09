import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

export function RoomCard({
  image,
  title,
  price,
  features,
  className,
}: {
  image: string;
  title: string;
  price: string;
  features: string[];
  className?: string;
}) {
  return (
    <div
      className={cn("overflow-hidden rounded-2xl border bg-card", className)}
    >
      <div className="relative aspect-[4/3]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium">
          From {price}/night
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg">{title}</h3>
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          {features.map((f) => (
            <li key={f}>• {f}</li>
          ))}
        </ul>
        <div className="mt-4">
          <Link
            to="/#booking"
            className="inline-flex items-center rounded-xl border px-4 py-2 text-sm hover:bg-muted"
          >
            Reserve
          </Link>
        </div>
      </div>
    </div>
  );
}
