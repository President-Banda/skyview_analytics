import Navbar       from "@/components/Navbar";
import Header, { HeroProof } from "@/components/Header";
import ServicePaths from "@/components/ServicePaths";
import Services     from "@/components/Services";
import MediaGallery from "@/components/MediaGallery";
import Credentials  from "@/components/Credentials";
import ClientWork   from "@/components/ClientWork";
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
        <CoreValues />
        <HeroProof />
        <Services />
        <MediaGallery />
        <ClientWork />
        <Credentials />
      </main>
      <Footer />
    </div>
  );
}
