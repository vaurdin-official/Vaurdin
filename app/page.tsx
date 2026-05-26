import { HomeHero } from "@/components/home/HomeHero";
import { AboutStrip } from "@/components/home/AboutStrip";
import { ServicesStrip } from "@/components/home/ServicesStrip";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CallToAction } from "@/components/home/CallToAction";

export default function Home() {
  return (
    <>
      <HomeHero />
      <AboutStrip />
      <ServicesStrip />
      <PortfolioPreview />
      <Testimonials />
      <CallToAction />
    </>
  );
}
