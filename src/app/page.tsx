import { Hero } from "@/components/Hero";
import { LiveTicker } from "@/components/LiveTicker";
import { ReflexChallenge } from "@/components/ReflexChallenge";
import { HowItWorks } from "@/components/HowItWorks";
import { MovePacks } from "@/components/MovePacks";
import { CommunityMarket } from "@/components/CommunityMarket";
import { Features } from "@/components/Features";
import { Screenshots } from "@/components/Screenshots";
import { ProductionCta } from "@/components/ProductionCta";
import { Faq } from "@/components/Faq";
import { FAQS } from "@/components/faqData";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <Hero />
      <LiveTicker />
      <ReflexChallenge />
      <HowItWorks />
      <MovePacks />
      <CommunityMarket />
      <Features />
      <Screenshots />
      <ProductionCta />
      <Faq />
    </>
  );
}
