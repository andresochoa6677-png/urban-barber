import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { BookingLink } from "@/components/ui/BookingLink";
import { siteConfig } from "@/lib/config/site";

/**
 * Booking CTA: a dramatic, full-bleed high-contrast band that drives
 * visitors to the external booking platform. Oversized editorial headline
 * over a layered gold radial + grain backdrop, with a refined info column
 * (hours, location, booking) beside the call to action.
 */
export function BookingCTA() {
  // Find today's hours to surface as a quick reassurance.
  const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const todayHours = siteConfig.hours.find((h) => h.day === todayName);

  return (
    <section id="book" aria-labelledby="booking-cta-title" className="px-4 py-20 sm:py-24">
      <Reveal className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-gradient-to-br from-[#1a1612] via-[#15120e] to-black shadow-lift">
        {/* Layered ambient glows */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(194,161,101,0.28),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_100%,rgba(194,161,101,0.12),transparent_50%)]"
        />
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-70" />

        {/* Oversized ghost wordmark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[12rem] leading-none text-accent/[0.05] sm:text-[16rem]"
        >
          UB
        </span>

        <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16 lg:p-16">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
              Ready when you are
            </span>
            <h2
              id="booking-cta-title"
              className="font-display text-[2.25rem] font-medium leading-[1.02] tracking-tight text-foreground sm:text-5xl md:text-6xl"
            >
              Book your next visit
              <br />
              to the <span className="italic text-gold-gradient">chair.</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-foreground/70">
              Secure your slot in under a minute. Pick your barber, your service
              and a time that works — all through our booking platform.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <BookingLink size="lg" variant="primary" />
            </div>
          </div>

          <dl className="grid gap-7 border-t border-white/10 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 text-accent">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-accent">
                  Today
                </dt>
                <dd className="mt-1 text-foreground/80">
                  {todayHours?.closed ? "Closed today" : todayHours?.hours ?? "See hours"}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 text-accent">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-accent">
                  Find us
                </dt>
                <dd className="mt-1 text-foreground/80">
                  {siteConfig.address.line1}, {siteConfig.address.city}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/30 text-accent">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-accent">
                  Booking
                </dt>
                <dd className="mt-1 text-foreground/80">
                  Online, 24/7. Walk-ins welcome subject to availability.
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
