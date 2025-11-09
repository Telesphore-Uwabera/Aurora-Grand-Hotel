import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
            ? "bg-background/80 backdrop-blur border-b"
            : "bg-transparent",
        )}
      >
        <div className="container flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-full bg-primary grid place-items-center text-primary-foreground font-bold">
              A
            </div>
            <span className="font-serif text-xl tracking-wide">
              Aurora Grand
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link to="/#rooms" className="hover:text-primary">
              Rooms
            </Link>
            <Link to="/#amenities" className="hover:text-primary">
              Amenities
            </Link>
            <Link to="/#reviews" className="hover:text-primary">
              Reviews
            </Link>
            <Link to="/#offers" className="hover:text-primary">
              Offers
            </Link>
            <Link to="/#contact" className="hover:text-primary">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/#booking"
              className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-primary-foreground hover:opacity-90 transition"
            >
              Book Now
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t bg-card/50">
        <div className="container grid gap-8 py-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-serif text-lg">
              <div className="h-8 w-8 rounded-full bg-primary grid place-items-center text-primary-foreground font-bold">
                A
              </div>
              Aurora Grand Hotel
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              A modern sanctuary in the heart of the city. Timeless design,
              exceptional service, unforgettable stays.
            </p>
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
                <Link to="/#rooms" className="hover:text-primary">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link to="/#amenities" className="hover:text-primary">
                  Spa & Wellness
                </Link>
              </li>
              <li>
                <Link to="/#offers" className="hover:text-primary">
                  Special Offers
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-primary">
                  Admin
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Business</h4>
            <ul className="space-y-2 text-sm">
              <li>Google Business Profile</li>
              <li>Search Engine Optimization</li>
              <li>Web Maintenance</li>
              <li>Professional Emails</li>
            </ul>
          </div>
        </div>
        <div className="border-t py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Aurora Grand Hotel. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
