import type { Metadata } from "next";
import { Hero, FeatureStrip } from "@/components/home/Hero";
import { PopularTools } from "@/components/tools/ToolSections";
import { HowItWorks, WhyChoose, FAQSection, SEOIntro } from "@/components/home/ContentSections";

export const metadata: Metadata = {
  title: "SmartFileTools - Free Online Image Converter, Resizer & Compressor",
  description: "Convert, compress, resize, crop, rotate and edit image backgrounds online with free browser-based image tools.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <><Hero /><FeatureStrip /><PopularTools /><HowItWorks /><WhyChoose /><FAQSection /><SEOIntro /></>;
}
