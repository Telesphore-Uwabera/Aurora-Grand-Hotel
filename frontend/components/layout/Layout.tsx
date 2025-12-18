import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type NavLink = {
  label: string;
  to: string;
  submenu?: { label: string; to: string }[];
  match?: string[];
};

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [hasAcceptedCookies, setHasAcceptedCookies] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.localStorage.getItem("aurora:cookies-consent") === "accepted";
  });
  const location = useLocation();
  const navItems: NavLink[] = [
    { label: "Home", to: "/" },
    {
      label: "Rooms",
      to: "/rooms",
      submenu: [
        { label: "Deluxe King", to: "/rooms#deluxe-king-room" },
        { label: "Signature Suite", to: "/rooms#signature-suite" },
        { label: "Superior Twin", to: "/rooms#superior-twin" },
        { label: "Executive Suite", to: "/rooms#executive-suite" },
        { label: "Skyline Penthouse", to: "/rooms#skyline-penthouse" },
        { label: "Family Retreat Suite", to: "/rooms#family-retreat-suite" },
      ],
      match: ["/rooms"],
    },
    {
      label: "Services",
      to: "/amenities",
      submenu: [
        { label: "Amenities & Spa", to: "/amenities" },
        { label: "Dining", to: "/dining" },
        { label: "Experiences", to: "/experiences" },
        { label: "Events", to: "/events" },
      ],
      match: ["/dining", "/experiences", "/events"],
    },
    {
      label: "Discover",
      to: "/reviews",
      submenu: [
        { label: "Guest Reviews", to: "/reviews" },
        { label: "Gallery", to: "/gallery" },
        { label: "Special Offers", to: "/offers" },
      ],
      match: ["/gallery", "/offers"],
    },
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

  const footerLegalLinks = [
    { label: "Privacy Policy", to: "/privacy-policy" },
    { label: "Terms & Conditions", to: "/terms-and-conditions" },
    { label: "Cookie Policy", to: "/cookie-policy" },
  ];

  const isActive = (item: NavLink) => {
    const candidates = [item.to.replace(/#.*/, ""), ...(item.match ?? [])];
    return candidates.includes(location.pathname);
  };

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

  const acceptCookies = () => {
    try {
      window.localStorage.setItem("aurora:cookies-consent", "accepted");
    } catch {
      // ignore storage errors
    }
    setHasAcceptedCookies(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b bg-background/90 shadow-lg backdrop-blur"
            : "bg-gradient-to-b from-blue-950/40 via-blue-900/20 to-transparent",
        )}
      >
        <div className="container">
          {/* Top utility bar */}
          <div className="flex items-center justify-between py-3 text-xs text-muted-foreground transition-colors duration-300">
            <div className="flex items-center gap-6 text-sm font-semibold text-foreground">
              <div className="hidden sm:inline-flex items-center gap-2 transition hover:text-primary hover:-translate-y-0.5">
                <span aria-hidden className="text-base">📞</span>
                <span className="tracking-wide">+1 (555) 012-3456</span>
              </div>
              <div className="hidden sm:inline-flex items-center gap-2 transition hover:text-primary hover:-translate-y-0.5">
                <span aria-hidden className="text-base">✉️</span>
                <span className="tracking-wide">info@auroragrand.com</span>
              </div>
              <div className="hidden lg:inline-flex items-center gap-2 transition hover:text-primary hover:-translate-y-0.5">
                <span aria-hidden className="text-base">🕘</span>
                <span className="tracking-wide">24/7 Reception</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.25em] text-foreground">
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
          <div className="flex items-center justify-between py-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-primary/10 shadow-inner transition-transform duration-300 hover:scale-105">
                <img src="/aurora-icon.svg" alt="Aurora Grand" className="h-7 w-7" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-lg tracking-wide">Aurora Grand</span>
                <small className="text-xs text-muted-foreground">
                  Luxury Hotel
                </small>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-2 text-base font-semibold">
              {navItems.map((item) =>
                item.submenu ? (
                  <div key={item.label} className="relative group">
                    <Link
                      to={item.to}
                      aria-current={isActive(item) ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveDropdown((prev) =>
                          prev === item.label ? null : item.label,
                        );
                      }}
                      className={cn(
                        "group relative inline-flex items-center gap-2 rounded-full border border-transparent px-5 py-2.5 text-base font-semibold tracking-wide transition-all duration-300 ease-out",
                        isActive(item)
                          ? "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/40"
                          : "text-muted-foreground hover:-translate-y-0.5 hover:text-primary hover:ring-1 hover:ring-primary/40 hover:bg-primary/5",
                      )}
                    >
                      <span>{item.label}</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={cn(
                          "h-3 w-3 transition-transform",
                          activeDropdown === item.label ? "rotate-180" : "",
                        )}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </Link>
                    <div
                      className={cn(
                        "absolute left-0 top-full mt-3 hidden w-56 rounded-3xl border border-border/50 bg-background/95 p-4 shadow-xl ring-1 ring-primary/20 backdrop-blur",
                        activeDropdown === item.label ? "block" : "",
                      )}
                    >
                      <div className="space-y-2">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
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
                    aria-current={isActive(item) ? "page" : undefined}
                    className={cn(
                      "group relative inline-flex items-center gap-2 rounded-full border border-transparent px-5 py-2.5 text-base font-semibold tracking-wide transition-all duration-300 ease-out",
                      isActive(item)
                        ? "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/40"
                        : "text-muted-foreground hover:-translate-y-0.5 hover:text-primary hover:ring-1 hover:ring-primary/40 hover:bg-primary/5",
                    )}
                  >
                    <span>{item.label}</span>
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
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === item.label ? null : item.label,
                        )
                      }
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition hover:bg-muted/60",
                        isActive(item)
                          ? "text-primary bg-primary/10 border border-primary/40"
                          : "text-foreground border border-transparent hover:border-primary/40",
                      )}
                    >
                      <span>{item.label}</span>
                      {item.submenu ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={cn(
                            "h-4 w-4 transition-transform",
                            mobileExpanded === item.label ? "rotate-180" : "",
                          )}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      ) : (
                        isActive(item) && (
                          <span aria-hidden className="text-xs text-primary">
                            Active
                          </span>
                        )
                      )}
                    </button>
                    {item.submenu && mobileExpanded === item.label && (
                      <div className="ml-3 grid gap-1 rounded-xl bg-muted/40 p-2 text-xs text-muted-foreground">
                        {item.submenu.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            className="rounded-lg px-3 py-2 transition hover:bg-muted/60"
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

      {!hasAcceptedCookies && (
        <div className="fixed inset-x-0 bottom-0 z-40">
          <div className="container pb-6">
            <div className="mx-auto max-w-3xl rounded-3xl border border-border/70 bg-background/95 px-5 py-4 shadow-2xl backdrop-blur">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-foreground">
                    We use cookies to enhance your stay
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Aurora Grand uses essential and analytics cookies to keep the site secure,
                    remember your preferences, and measure performance.{" "}
                    <Link
                      to="/cookie-policy"
                      className="font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      Learn more
                    </Link>
                    .
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={acceptCookies}
                    className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    Accept all cookies
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-slate-200">
        <div className="pointer-events-none absolute -top-32 left-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-120px] right-[-60px] h-80 w-80 rounded-full bg-indigo-700/30 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-[-100px] left-[-80px] h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="relative container space-y-16 py-20">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 px-8 py-10 shadow-2xl backdrop-blur">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-500/20 via-transparent to-purple-500/20" />
            <div className="relative flex flex-col gap-6 text-slate-100 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.5em] text-blue-200">
                  Plan your next gathering
                </p>
                <h3 className="font-serif text-3xl text-white">
                  From board meetings to rooftop soirées, Aurora Grand hosts it all.
                </h3>
                <p className="text-sm text-slate-200/80">
                  Connect with our events team for bespoke proposals, venue tours, and culinary collaborations tailored to your vision.
                </p>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Meet the planners
              </Link>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-12">
            <div className="space-y-5 xl:col-span-3">
              <div className="flex items-center gap-3 font-serif text-lg">
                <div className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white/10 ring-1 ring-white/20">
                  <img src="/aurora-icon.svg" alt="Aurora Grand" className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-white">Aurora Grand Hotel</div>
                  <div className="text-xs uppercase tracking-[0.35em] text-blue-200/80">
                    Luxury stays & curated experiences
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-200/80 leading-relaxed">
                A modern sanctuary in the heart of the city. Timeless design, exceptional service, unforgettable stays.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  aria-label="facebook"
                  className="group grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-[#1877F2]/40"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#1877F2] transition group-hover:text-white">
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2 6.48 2 2 6.48 2 12.07c0 5 3.66 9.13 8.44 9.94v-7.04H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.62.77-1.62 1.56v1.87h2.77l-.44 2.9h-2.33V22c4.78-.81 8.44-4.94 8.44-9.93z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="instagram"
                  className="group grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-pink-400/40"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-pink-400 transition group-hover:text-white">
                    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 6.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm4.5-3.7a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 9.5A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="x"
                  className="group grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-neutral-400/40"
                >
                  <svg width="18" height="18" viewBox="0 0 512 512" fill="currentColor" className="text-white/80 transition group-hover:text-white">
                    <path d="M389.2 35.3h76.1L311.4 212l170.2 264.7h-133L238.5 318.1 96.1 476.7H20.1l165.8-190.5L24.5 35.3h133.9l119 164.2 111.8-164.2ZM367.9 431.3h36.2L145.5 77.6h-38.9L367.9 431.3Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="linkedin"
                  className="group grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-[#0A66C2]/40"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#0A66C2] transition group-hover:text-white">
                    <path d="M4.98 3.5a2.24 2.24 0 1 1 0 4.48 2.24 2.24 0 0 1 0-4.48zM3 9h3.95v12H3zm7.5 0h3.78v1.64h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.81 2.67 4.81 6.14V21H19v-5.17c0-1.23-.02-2.81-1.71-2.81-1.71 0-1.97 1.34-1.97 2.72V21h-3.8z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="space-y-4 xl:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-200">
                Contact
              </h4>
              <ul className="space-y-2 text-sm text-slate-200/80">
                <li>info@auroragrand.com</li>
                <li>booking@auroragrand.com</li>
                <li>admin@auroragrand.com</li>
                <li>+1 (555) 012-3456</li>
              </ul>
            </div>

            <div className="space-y-4 xl:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-200">
                Hotel
              </h4>
              <ul className="space-y-2 text-sm text-slate-200/80">
                {footerHotelLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center transition hover:-translate-y-0.5 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 xl:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-200">
                Quick links
              </h4>
              <ul className="space-y-2 text-sm text-slate-200/80">
                {footerQuickLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center transition hover:-translate-y-0.5 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 xl:col-span-3">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-200">
                Newsletter
              </h4>
              <p className="text-sm text-slate-200/80">
                Get special offers and curated travel inspiration each month.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Subscribed!");
                }}
                className="flex gap-3 rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur"
              >
                <input
                  placeholder="Email address"
                  className="h-11 w-full rounded-2xl border border-transparent bg-transparent px-4 text-sm text-white placeholder:text-slate-400 outline-none transition focus:border-blue-300/60 focus:ring-2 focus:ring-blue-400/40"
                />
                <button className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-2xl bg-white px-5 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-slate-400">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 py-6 text-center text-xs text-slate-400">
          <div className="container flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div>
              © {new Date().getFullYear()} Aurora Grand Hotel. All rights reserved. Designed by{" "}
              <a
                href="https://uwaberatelesphore.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-blue-300 hover:text-white"
              >
                Uwabera Telesphore
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {footerLegalLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
