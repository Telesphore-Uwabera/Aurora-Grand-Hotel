import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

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
          "fixed top-0 inset-x-0 z-50 transition-colors",
          scrolled
            ? "bg-background/90 backdrop-blur border-b"
            : "bg-transparent",
        )}
      >
        <div className="container">
          {/* Top utility bar */}
          <div className="flex items-center justify-between text-xs text-muted-foreground py-2">
            <div className="flex items-center gap-4">
              <div className="hidden sm:inline">📞 +1 (555) 012-3456</div>
              <div className="hidden sm:inline">✉️ info@auroragrand.com</div>
              <div className="hidden lg:inline">🕘 24/7 Reception</div>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/contact" className="hover:text-primary">
                Contact
              </Link>
              <Link to="/booking" className="hover:text-primary">
                Book
              </Link>
              <Link to="/reviews" className="hover:text-primary">
                Reviews
              </Link>
            </div>
          </div>

          {/* Main header row */}
          <div className="flex items-center justify-between py-3">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-primary grid place-items-center text-primary-foreground font-bold">
                A
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg">Aurora Grand</span>
                <small className="text-xs text-muted-foreground">
                  Luxury Hotel
                </small>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <div className="relative group">
                <Link
                  to="/rooms"
                  className={cn(
                    "hover:text-primary",
                    location.pathname === "/rooms"
                      ? "text-primary font-semibold"
                      : "",
                  )}
                >
                  Rooms
                </Link>
                <div className="absolute left-0 top-full mt-2 hidden w-48 rounded-lg border bg-card p-3 group-hover:block">
                  <Link
                    to="/rooms"
                    className="block py-1 text-sm hover:text-primary"
                  >
                    Deluxe King
                  </Link>
                  <Link
                    to="/rooms"
                    className="block py-1 text-sm hover:text-primary"
                  >
                    Signature Suite
                  </Link>
                  <Link
                    to="/rooms"
                    className="block py-1 text-sm hover:text-primary"
                  >
                    Superior Twin
                  </Link>
                </div>
              </div>

              <Link
                to="/amenities"
                className={cn(
                  "hover:text-primary",
                  location.pathname === "/amenities"
                    ? "text-primary font-semibold"
                    : "",
                )}
              >
                Amenities
              </Link>
              <Link
                to="/reviews"
                className={cn(
                  "hover:text-primary",
                  location.pathname === "/reviews"
                    ? "text-primary font-semibold"
                    : "",
                )}
              >
                Reviews
              </Link>
              <Link to="/offers" className="hover:text-primary">
                Offers
              </Link>
              <Link
                to="/contact"
                className={cn(
                  "hover:text-primary",
                  location.pathname === "/contact"
                    ? "text-primary font-semibold"
                    : "",
                )}
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to="/booking"
                className="hidden md:inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-primary-foreground hover:opacity-90 transition"
              >
                Book Now
              </Link>
              <button
                aria-label="Toggle menu"
                onClick={() => setOpen((s) => !s)}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-card"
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
          <div className="md:hidden border-t bg-card transition-all duration-200">
            <div className="container py-4">
              <div className="flex flex-col gap-3 text-sm">
                <Link to="/rooms" className="block">
                  Rooms
                </Link>
                <Link to="/amenities" className="block">
                  Amenities
                </Link>
                <Link to="/reviews" className="block">
                  Reviews
                </Link>
                <Link to="/contact" className="block">
                  Contact
                </Link>
                <Link
                  to="/booking"
                  className="mt-2 inline-flex w-max items-center rounded-full bg-primary px-4 py-2 text-primary-foreground"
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

      <footer className="border-t bg-card/50">
        <div className="container grid gap-8 py-12 md:grid-cols-5">
          <div>
            <div className="flex items-center gap-3 font-serif text-lg">
              <div className="h-10 w-10 rounded-full bg-primary grid place-items-center text-primary-foreground font-bold">
                A
              </div>
              <div>
                <div>Aurora Grand Hotel</div>
                <div className="text-xs text-muted-foreground">
                  Luxury stays & curated experiences
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              A modern sanctuary in the heart of the city. Timeless design,
              exceptional service, unforgettable stays.
            </p>
            <div className="mt-4 flex items-center gap-3 text-sm">
              <a
                href="#"
                aria-label="facebook"
                className="rounded-full p-2 hover:bg-muted"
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
                className="rounded-full p-2 hover:bg-muted"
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
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>info@auroragrand.com</li>
              <li>booking@auroragrand.com</li>
              <li>admin@auroragrand.com</li>
              <li>+1 (555) 012-3456</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Hotel</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/rooms" className="hover:text-primary">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link to="/amenities" className="hover:text-primary">
                  Spa & Wellness
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-primary">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="hover:text-primary">
                  Contact & Location
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-primary">
                  Guest Reviews
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-primary">
                  Booking
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-primary">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Newsletter</h4>
            <p className="text-sm text-muted-foreground">
              Get special offers and updates
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed!");
              }}
              className="mt-3 flex gap-2"
            >
              <input
                placeholder="Email address"
                className="h-11 w-full rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="h-11 rounded-xl bg-primary px-4 text-primary-foreground">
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
