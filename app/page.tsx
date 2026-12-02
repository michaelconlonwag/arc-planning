import SiteNav from "@/components/marketing/SiteNav";
import Hero from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import Included from "@/components/marketing/Included";
import Pricing from "@/components/marketing/Pricing";
import Faq from "@/components/marketing/Faq";
import Footer, { ClosingCta } from "@/components/marketing/Footer";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <Hero />
      <HowItWorks />
      <Included />
      <Pricing />
      <Faq />
      <ClosingCta />
      <Footer />
    </>
  );
}
