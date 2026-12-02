import SiteNav from "@/components/marketing/SiteNav";
import Hero from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import Included from "@/components/marketing/Included";
import Different from "@/components/marketing/Different";
import Pricing from "@/components/marketing/Pricing";
import Team from "@/components/marketing/Team";
import Faq from "@/components/marketing/Faq";
import Footer, { ClosingCta } from "@/components/marketing/Footer";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <Hero />
      <HowItWorks />
      <Different />
      <Included />
      <Team />
      <Pricing />
      <Faq />
      <ClosingCta />
      <Footer />
    </>
  );
}
