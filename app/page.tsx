import dynamic from "next/dynamic";
import { Navigation } from "./components/layout/Navigation";
import { Footer } from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import { ConsultingServices } from "./components/sections/ConsultingServices";
import {
  organizationStructuredData,
  personStructuredData,
  professionalServiceStructuredData,
} from "./lib/structuredData";

const ProfessionalProjects = dynamic(
  () =>
    import("./components/sections/ProfessionalProjects").then(
      (mod) => mod.ProfessionalProjects,
    ),
  {
    loading: () => <div className="min-h-[320px]" aria-hidden="true" />,
  },
);

const ConsultingApproach = dynamic(
  () =>
    import("./components/sections/ConsultingApproach").then(
      (mod) => mod.ConsultingApproach,
    ),
  {
    loading: () => <div className="min-h-[280px]" aria-hidden="true" />,
  },
);

const Contact = dynamic(
  () => import("./components/sections/Contact").then((mod) => mod.Contact),
  {
    loading: () => <div className="min-h-[420px]" aria-hidden="true" />,
  },
);

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceStructuredData),
        }}
      />
      <Navigation />
      <main>
        <HeroSection />
        <ConsultingServices />
        <ProfessionalProjects />
        <ConsultingApproach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
