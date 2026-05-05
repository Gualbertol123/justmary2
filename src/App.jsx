import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useI18n } from "./hooks/useI18n";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Cookie from "./components/Cookie";
import PaletteSwitcher from "./components/PaletteSwitcher";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Destinations from "./pages/Destinations";
import Styles from "./pages/Styles";
import Stories from "./pages/Stories";
import Portfolio from "./pages/Portfolio";
import Visit from "./pages/Visit";
import Contact from "./pages/Contact";

function Layout({ lang, setLang, t }) {
  return (
    <>
      <Header lang={lang} setLang={setLang} t={t} />
      <Routes>
        <Route path="/" element={<Home t={t} />} />
        <Route path="/about" element={<About t={t} />} />
        <Route path="/services" element={<Services t={t} />} />
        <Route path="/destinations" element={<Destinations t={t} />} />
        <Route path="/styles" element={<Styles t={t} />} />
        <Route path="/stories" element={<Stories t={t} />} />
        <Route path="/portfolio" element={<Portfolio t={t} />} />
        <Route path="/visit" element={<Visit t={t} />} />
        <Route path="/contact" element={<Contact t={t} />} />
      </Routes>
      <Footer t={t} />
      <Cookie />
      <PaletteSwitcher />
    </>
  );
}

export default function App() {
  const { lang, setLang, t } = useI18n();

  return (
    <BrowserRouter>
      <Layout lang={lang} setLang={setLang} t={t} />
    </BrowserRouter>
  );
}
