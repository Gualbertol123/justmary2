import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import IntroLetter from "../components/IntroLetter";
import Services from "../components/Services";
import Destinations from "../components/Destinations";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export default function Home({ t }) {
  return (
    <>
      <Hero t={t} />
      <Marquee />
      <IntroLetter t={t} />
      <Services t={t} />
      <Destinations t={t} />
      <Testimonials t={t} />
      <CTA t={t} />
    </>
  );
}
