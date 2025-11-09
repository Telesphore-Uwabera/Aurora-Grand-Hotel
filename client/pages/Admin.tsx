import { useMemo, useState } from "react";

interface Booking {
  id: string;
  guest: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: "in-house" | "checked-in" | "checked-out" | "upcoming";
}

const seed: Booking[] = [
  {
    id: "B-101",
    guest: "Ava Thompson",
    room: "Deluxe King",
    checkIn: "2025-11-09",
    checkOut: "2025-11-12",
    status: "in-house",
  },
  {
    id: "B-102",
    guest: "Liam Carter",
    room: "Signature Suite",
    checkIn: "2025-11-07",
    checkOut: "2025-11-10",
    status: "checked-in",
  },
  {
    id: "B-103",
    guest: "Mia Patel",
    room: "Superior Twin",
    checkIn: "2025-11-12",
    checkOut: "2025-11-14",
    status: "upcoming",
  },
  {
    id: "B-104",
    guest: "Noah Kim",
    room: "Superior Twin",
    checkIn: "2025-11-05",
    checkOut: "2025-11-07",
    status: "checked-out",
  },
];

export default function Admin() {
  const [query, setQuery] = useState("");
  const data = useMemo(() => {
    return seed.filter((b) =>
      [b.id, b.guest, b.room, b.status]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  }, [query]);

  return (
    <div className="pt-20">
      <div className="container py-8">
        <h1 className="font-serif text-3xl">Admin · Booking Overview</h1>
        <p className="mt-2 text-muted-foreground">
          Track check-ins, check-outs, and in-house guests.
        </p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bookings..."
            className="h-11 w-full max-w-sm rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-primary"
          />
          <span className="text-sm text-muted-foreground">
            {data.length} results
          </span>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border">
          <table className="min-w-full divide-y">
            <thead className="bg-muted/50 text-left text-sm">
              <tr>
                <th className="px-4 py-3">Booking ID</th>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Check-in</th>
                <th className="px-4 py-3">Check-out</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.map((b) => (
                <tr key={b.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{b.id}</td>
                  <td className="px-4 py-3">{b.guest}</td>
                  <td className="px-4 py-3">{b.room}</td>
                  <td className="px-4 py-3">{b.checkIn}</td>
                  <td className="px-4 py-3">{b.checkOut}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        b.status === "in-house"
                          ? "rounded-full bg-emerald-100 text-emerald-700 px-2 py-1 text-xs"
                          : b.status === "checked-in"
                            ? "rounded-full bg-blue-100 text-blue-700 px-2 py-1 text-xs"
                            : b.status === "checked-out"
                              ? "rounded-full bg-gray-200 text-gray-700 px-2 py-1 text-xs"
                              : "rounded-full bg-amber-100 text-amber-700 px-2 py-1 text-xs"
                      }
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
