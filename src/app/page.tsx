import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import WhyManzilix from "../components/WhyManzilix";
import HowItWorks from "../components/HowItWorks";
import CollegeReality from "@/components/CollegeReality";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white min-h-screen">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/20 blur-[150px] rounded-full" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Stats />
        <WhyManzilix />
        <HowItWorks />
        <CollegeReality />
        <Testimonials />
        <CTA />
        <Footer />
      </div>

    </main>
  );
}