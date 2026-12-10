import Navbar       from "@/components/Navbar";
import Header, { HeroProof } from "@/components/Header";
import ServicePaths from "@/components/ServicePaths";
import CropcareCaseStudy from "@/components/CropcareCaseStudy";
import Services     from "@/components/Services";
import Credentials  from "@/components/Credentials";
import Testimonial  from "@/components/Testimonial";
import CoreValues   from "@/components/CoreValues";
import Footer       from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SectionNav   from "@/components/SectionNav";
import BackToTop    from "@/components/BackToTop";
import SectionReveals from "@/components/SectionReveals";

export default function Home() {
  return (
    <div>
      <SectionReveals />
      <ScrollProgress />
      <SectionNav />
      <BackToTop />
      <Navbar />
      <main>
        <Header />
        <ServicePaths />
        <HeroProof />
        <CropcareCaseStudy />
        <Services />
        <Credentials />
        <Testimonial />
        <CoreValues />
      </main>
      <Footer />
    </div>
  );
}
