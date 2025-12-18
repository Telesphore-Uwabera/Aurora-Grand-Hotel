export default function CookiePolicy() {
  return (
    <div className="bg-slate-950 text-slate-100">
      <section className="bg-[radial-gradient(circle_at_top,_#1d4ed8_0,_transparent_55%),radial-gradient(circle_at_bottom,_#0f172a_0,_#020617_60%)] py-20">
        <div className="container max-w-3xl space-y-8">
          <header className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-300">
              Cookies
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-white">
              Aurora Grand Hotel Cookie Policy
            </h1>
            <p className="text-sm text-slate-300/80">
              This Cookie Policy explains how Aurora Grand Hotel uses cookies and similar
              technologies on our website.
            </p>
          </header>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-sm leading-relaxed text-slate-200 shadow-xl backdrop-blur">
            <section className="space-y-2">
              <h2 className="font-semibold text-white">1. What are cookies?</h2>
              <p>
                Cookies are small text files stored on your device when you visit a
                website. They help the site remember your preferences, keep you signed in,
                and understand how visitors use the site.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">2. How we use cookies</h2>
              <p>
                We use essential cookies to enable core site functionality and security,
                and analytics cookies to understand website traffic and improve your
                experience. We do not use cookies to sell your personal data.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">3. Managing cookies</h2>
              <p>
                You can accept or decline cookies through the banner on this site and
                adjust your browser settings to block or delete cookies at any time.
                Please note that disabling certain cookies may affect website
                functionality.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">4. Updates</h2>
              <p>
                We may update this Cookie Policy from time to time. The latest version
                will always be available on this page and applies from the date it is
                published.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}

