import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Routes from "@/components/Routes";
import Schedule from "@/components/Schedule";
import Interior from "@/components/Interior";
import WhyUs from "@/components/WhyUs";
import News from "@/components/News";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Routes />
        <Schedule />
        <Interior />
        <WhyUs />
        <News />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
