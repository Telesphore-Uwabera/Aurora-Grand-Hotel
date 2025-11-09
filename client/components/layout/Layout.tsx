import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navItems = [
    {
      label: "Rooms",
      to: "/rooms",
      submenu: [
        { label: "Deluxe King", to: "/rooms" },
        { label: "Signature Suite", to: "/rooms" },
        { label: "Superior Twin", to: "/rooms" },
      ],
    },
    { label: "Amenities", to: "/amenities" },
    { label: "Dining", to: "/dining" },
    { label: "Experiences", to: "/experiences" },
    { label: "Events", to: "/events" },
    { label: "Reviews", to: "/reviews" },
    { label: "Gallery", to: "/gallery" },
    { label: "Offers", to: "/offers" },
    { label: "Contact", to: "/contact" },
  ];
  const footerHotelLinks = [
    { label: "Rooms & Suites", to: "/rooms" },
    { label: "Spa & Wellness", to: "/amenities" },
    { label: "Dining", to: "/dining" },
    { label: "Experiences", to: "/experiences" },
    { label: "Special Offers", to: "/offers" },
  ];
  const footerQuickLinks = [
    { label: "Contact & Location", to: "/contact" },
    { label: "Guest Reviews", to: "/reviews" },
    { label: "Booking", to: "/booking" },
    { label: "Gift Cards", to: "/" },
    { label: "Careers", to: "/" },
    { label: "Gallery", to: "/gallery" },
    { label: "Meetings & Events", to: "/events" },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on navigation
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  // Smooth scroll to hash targets when navigating between hash links
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,transform] duration-300",
          scrolled
            ? "bg-background/95 backdrop-blur border-b shadow-lg"
            : "bg-transparent",
        )}
      >
        <div className="container">
          {/* Top utility bar */}
          <div className="flex items-center justify-between py-2 text-xs text-muted-foreground transition-colors duration-300">
            <div className="flex items-center gap-4">
              <div className="hidden sm:inline-flex items-center gap-2 transition hover:text-primary hover:-translate-y-0.5">
                <span aria-hidden>📞</span>
                <span>+1 (555) 012-3456</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-2 transition hover:text-primary hover:-translate-y-0.5">
                <span aria-hidden>✉️</span>
                <span>info@auroragrand.com</span>
              </div>
              <div className="hidden lg:inline-flex items-center gap-2 transition hover:text-primary hover:-translate-y-0.5">
                <span aria-hidden>🕘</span>
                <span>24/7 Reception</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="transition hover:text-primary hover:-translate-y-0.5"
              >
                Contact
              </Link>
              <Link
                to="/booking"
                className="transition hover:text-primary hover:-translate-y-0.5"
              >
                Book
              </Link>
              <Link
                to="/reviews"
                className="transition hover:text-primary hover:-translate-y-0.5"
              >
                Reviews
              </Link>
            </div>
          </div>

          {/* Main header row */}
          <div className="flex items-center justify-between py-3">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-primary grid place-items-center text-primary-foreground font-bold shadow-md transition-transform duration-300 hover:scale-105">
                A
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg tracking-wide">Aurora Grand</span>
                <small className="text-xs text-muted-foreground">
                  Luxury Hotel
                </small>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1 text-sm">
              {navItems.map((item) =>
                item.submenu ? (
                  <div key={item.label} className="relative group">
                    <Link
                      to={item.to}
                      aria-current={isActive(item.to) ? "page" : undefined}
                      className={cn(
                        "group relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-all duration-200",
                        isActive(item.to)
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary hover:-translate-y-0.5",
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden
                        className={cn(
                          "pointer-events-none absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-primary transition-transform duration-300",
                          isActive(item.to)
                            ? "scale-x-100"
                            : "origin-left scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                    <div className="absolute left-0 top-full mt-3 hidden w-48 rounded-2xl border bg-card/95 p-3 shadow-xl ring-1 ring-border/40 backdrop-blur group-hover:block">
                      <div className="space-y-1">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            className="block rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted/40 hover:text-primary"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={isActive(item.to) ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-all duration-200",
                      isActive(item.to)
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary hover:-translate-y-0.5",
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-2 -bottom-1 h-0.5 rounded-full bg-primary transition-transform duration-300",
                        isActive(item.to)
                          ? "scale-x-100"
                          : "origin-left scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                ),
              )}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to="/booking"
                className="hidden md:inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Book Now
              </Link>
              <button
                aria-label="Toggle menu"
                onClick={() => setOpen((s) => !s)}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-card transition hover:-translate-y-0.5 hover:border-primary/40"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={
                      open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t bg-card/95 backdrop-blur transition-all duration-200">
            <div className="container py-4">
              <div className="flex flex-col gap-2 text-sm">
                {navItems.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <Link
                      to={item.to}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3 py-2 transition hover:bg-muted/60",
                        isActive(item.to) ? "text-primary font-semibold" : "text-foreground",
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive(item.to) && (
                        <span aria-hidden className="text-xs text-primary">
                          Active
                        </span>
                      )}
                    </Link>
                    {item.submenu && (
                      <div className="ml-2 grid gap-1 text-xs text-muted-foreground">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            className="rounded-lg px-3 py-2 transition hover:bg-muted/40"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link
                  to="/booking"
                  className="mt-3 inline-flex w-max items-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-gradient-to-b from-blue-950/8 via-background to-background/95">
        <div className="container grid gap-10 py-14 md:grid-cols-5">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-serif text-lg">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground font-bold shadow-md">
                A
              </div>
              <div>
                <div>Aurora Grand Hotel</div>
                <div className="text-xs text-muted-foreground">
                  Luxury stays & curated experiences
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A modern sanctuary in the heart of the city. Timeless design, exceptional
              service, unforgettable stays.
            </p>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <a
                href="#"
                aria-label="facebook"
                className="grid h-9 w-9 place-items-center rounded-full border border-transparent bg-muted/40 transition hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.48 2 2 6.48 2 12.07c0 5 3.66 9.13 8.44 9.94v-7.04H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.62.77-1.62 1.56v1.87h2.77l-.44 2.9h-2.33V22c4.78-.81 8.44-4.94 8.44-9.93z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="instagram"
                className="grid h-9 w-9 place-items-center rounded-full border border-transparent bg-muted/40 transition hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 6.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm4.5-3.7a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 9.5A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-foreground">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>info@auroragrand.com</li>
              <li>booking@auroragrand.com</li>
              <li>admin@auroragrand.com</li>
              <li>+1 (555) 012-3456</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-foreground">Hotel</h4>
            <ul className="space-y-2 text-sm">
              {footerHotelLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center transition hover:-translate-y-0.5 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {footerQuickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center transition hover:-translate-y-0.5 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-foreground">Newsletter</h4>
            <p className="text-sm text-muted-foreground">
              Get special offers and curated travel inspiration each month.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed!");
              }}
              className="mt-3 flex gap-2 rounded-2xl border border-border/60 bg-background/80 p-2 shadow-sm backdrop-blur-sm"
            >
              <input
                placeholder="Email address"
                className="h-11 w-full rounded-xl border border-transparent bg-background px-3 outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/30"
              />
              <button className="h-11 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="border-t py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Aurora Grand Hotel. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
