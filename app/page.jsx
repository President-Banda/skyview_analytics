import Navbar       from "@/components/Navbar";
import Header, { HeroProof } from "@/components/Header";
import ServicePaths from "@/components/ServicePaths";
import Services     from "@/components/Services";
import MediaGallery from "@/components/MediaGallery";
import Credentials  from "@/components/Credentials";
import Affiliates from "@/components/Affiliates";
import AwsCertifications from "@/components/AwsCertifications";
import ClientWork   from "@/components/ClientWork";
import CoreValues   from "@/components/CoreValues";
import Footer       from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop    from "@/components/BackToTop";
import SectionReveals from "@/components/SectionReveals";
import SectionMagnet from "@/components/SectionMagnet";

export default function Home() {
  return (
    <div>
      <SectionReveals />
      <SectionMagnet />
      <ScrollProgress />
      <BackToTop />
      <Navbar />
      <main>
        <Header />
        <ServicePaths />
        <CoreValues />
        <HeroProof />
        <AwsCertifications />
        <Services />
        <MediaGallery />
        <ClientWork />
        <Credentials />
        <Affiliates />
      </main>
      <Footer />
    </div>
  );
}
