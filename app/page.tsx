import { Navigation } from "./components/layout/Navigation";
import { Footer } from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import { ConsultingServices } from "./components/sections/ConsultingServices";
import { ProfessionalProjects } from "./components/sections/ProfessionalProjects";
import { ConsultingApproach } from "./components/sections/ConsultingApproach";
import { FounderSection } from "./components/sections/FounderSection";
import { CommonQuestions } from "./components/sections/CommonQuestions";
import { LatestPosts } from "./components/sections/LatestPosts";
import { Contact } from "./components/sections/Contact";
import {
  organizationStructuredData,
  personStructuredData,
  professionalServiceStructuredData,
} from "./lib/structuredData";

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
        <FounderSection />
        <CommonQuestions />
        <LatestPosts />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
