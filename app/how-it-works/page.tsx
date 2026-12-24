import dynamic from "next/dynamic";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import SectionSkeleton from "@/components/ui/SectionSkeleton";

const Services = dynamic(() => import("@/components/landing/Services"), {
  loading: () => <SectionSkeleton />,
});
const Pricing = dynamic(() => import("@/components/landing/Pricing"), {
  loading: () => <SectionSkeleton />,
});
const CustomerStories = dynamic(() => import("@/components/landing/CustomerStories"), {
  loading: () => <SectionSkeleton />,
});
const FAQ = dynamic(() => import("@/components/landing/FAQ"), {
  loading: () => <SectionSkeleton />,
});

export default function LandingPage() {
  return (
    <main className="bg-[#F5F5F5]">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Services />
      <Pricing />
      <CustomerStories />
      <FAQ />
    </main>
  );
}
