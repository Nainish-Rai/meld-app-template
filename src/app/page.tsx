import { CtaSection } from "@/components/CTA";
import { FeatureSection } from "@/components/FeatureSection";
import { FeatureSectionThree } from "@/components/FeatureSectionThree";
import { FeatureTwoSection } from "@/components/FeatureTwoSection";
import { Hero } from "@/components/HeroSection";
import { LogosSection } from "@/components/LogosSection";
import { Testimonial } from "@/components/Testimonial";
import Image from "next/image";

export default function Home() {
  return (
    <div className=" mx-auto">
      <Hero />
      <FeatureSection />
      <LogosSection />
      <FeatureTwoSection />
      <div className="bg-[url('/clouds.webp')] mx-auto  bg-top bg-no-repeat">
        <FeatureSectionThree />
        <Testimonial />
      </div>
      <CtaSection />
    </div>
  );
}
