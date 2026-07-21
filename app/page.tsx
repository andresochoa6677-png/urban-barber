import {
  Hero,
  About,
  Services,
  WhyChooseUs,
  Barbers,
  Gallery,
  Testimonials,
  Pricing,
  FAQ,
  BookingCTA,
} from "@/components/sections";

/**
 * Home page. Each section is its own component so the page reads like a
 * table of contents and individual sections can be reused or reordered.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Barbers />
      <Gallery />
      <Testimonials />
      <Pricing />
      <FAQ />
      <BookingCTA />
    </>
  );
}
