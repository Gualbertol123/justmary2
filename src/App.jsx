import "./App.css";
import { useI18n } from "./hooks/useI18n";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import IntroLetter from "./components/IntroLetter";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Cookie from "./components/Cookie";
import PaletteSwitcher from "./components/PaletteSwitcher";

export default function App() {
  const { lang, setLang, t } = useI18n();

  return (
    <>
      <Header lang={lang} setLang={setLang} t={t} />
      <Hero t={t} />
      <Marquee />
      <IntroLetter t={t} />
      <Services t={t} />
      <Destinations t={t} />
      <Testimonials t={t} />
      <CTA t={t} />
      <Footer t={t} />
      <Cookie />
      <PaletteSwitcher />
    </>
  );
}
