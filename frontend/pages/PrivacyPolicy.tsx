import Layout from "@/components/layout/Layout";

export default function PrivacyPolicy() {
  return (
    <div className="bg-slate-950 text-slate-100">
      <section className="bg-[radial-gradient(circle_at_top,_#1d4ed8_0,_transparent_55%),radial-gradient(circle_at_bottom,_#0f172a_0,_#020617_60%)] py-20">
        <div className="container max-w-3xl space-y-8">
          <header className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-300">
              Privacy
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-white">
              Aurora Grand Hotel Privacy Policy
            </h1>
            <p className="text-sm text-slate-300/80">
              This Privacy Policy explains how Aurora Grand Hotel collects, uses, and
              protects your personal information when you browse our website or make a
              reservation.
            </p>
          </header>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-sm leading-relaxed text-slate-200 shadow-xl backdrop-blur">
            <section className="space-y-2">
              <h2 className="font-semibold text-white">1. Data we collect</h2>
              <p>
                We collect information you provide directly to us, such as your name,
                contact details, booking preferences, and payment details when you make a
                reservation or contact our team. We also collect limited technical data,
                like your IP address and browser type, to keep the site secure and
                improve performance.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">2. How we use your information</h2>
              <p>
                We use your information to process reservations, personalize your stay,
                communicate with you about your booking, and send you marketing updates
                when you opt in. We may also use aggregated, anonymized data for
                analytics to improve our services and website experience.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">3. Cookies & tracking</h2>
              <p>
                Our website uses cookies to remember your preferences, secure your
                session, and understand how guests use our site. You can manage cookies
                through your browser settings at any time. For more details, please see
                our Cookie Policy.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">4. Data sharing</h2>
              <p>
                We do not sell your personal data. We may share it with trusted service
                providers such as payment processors, booking engines, and email service
                partners who help us operate the hotel and our website, under appropriate
                data protection safeguards.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">5. Your rights</h2>
              <p>
                Depending on your jurisdiction, you may have rights to access, correct,
                or delete your personal data, as well as to object to or restrict certain
                processing. To exercise these rights, please contact our team at
                info@auroragrand.com.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-semibold text-white">6. Contact</h2>
              <p>
                If you have any questions about this Privacy Policy or how we handle your
                data, please contact Aurora Grand Hotel at info@auroragrand.com.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}

