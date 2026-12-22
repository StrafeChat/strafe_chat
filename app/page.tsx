import { Navbar } from "@/app/components/navbar";
import { Hero } from "@/app/components/hero";
import { FeaturesSection } from "@/app/components/features-section";
import { EncryptionDemo } from "@/app/components/encryption-demo";
import { HighlightsSection } from "@/app/components/highlights-section";
import { DevelopersSection } from "@/app/components/developers-section";
import { PushSection } from "@/app/components/push-section";
import { MoreSection } from "@/app/components/more-section";
import { SelfHostSection } from "@/app/components/self-host-section";
import { DownloadSection } from "@/app/components/download-section";
import { FaqSection } from "@/app/components/faq-section";
import { CommunityCta } from "@/app/components/community-cta";
import { Footer } from "@/app/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturesSection />
        <EncryptionDemo />
        <HighlightsSection />
        <DevelopersSection />
        <PushSection />
        <MoreSection />
        <SelfHostSection />
        <DownloadSection />
        <FaqSection />
        <CommunityCta />
      </main>
      <Footer />
    </>
  );
}
