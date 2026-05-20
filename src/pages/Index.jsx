import TopBar from "@/components/landing/TopBar";
import Hero from "@/components/landing/Hero";
import PainPoints from "@/components/landing/PainPoints";
import WhyParents from "@/components/landing/WhyParents";
import JobGuarantee from "@/components/landing/JobGuarantee";
import WhyStudents from "@/components/landing/WhyStudents";
import SuccessVision from "@/components/landing/SuccessVision";
import EntranceTest from "@/components/landing/EntranceTest";
import Testimonials from "@/components/landing/Testimonials";
import RegistrationForm from "@/components/landing/RegistrationForm";
import FAQ from "@/components/landing/FAQ";
import Urgency from "@/components/landing/Urgency";
import Footer from "@/components/landing/Footer";
import { StickyMobileCTA, WhatsAppFloat, ExitIntentPopup } from "@/components/landing/Floating";

function VideoEmbed() {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="w-full max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-8">
            A Glimpse Into Our World: Experience Hospitality Education Like Never Before
          </h2>
          <div className="relative w-full overflow-hidden rounded-lg shadow-lg" style={{ paddingTop: "56.25%" }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/U3CLkKqT24c"
              title="YouTube video player"
              frameBorder={0}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-6 text-center text-muted-foreground">
            It's working! Your video is now embedded on this page.
          </p>
        </div>
      </div>
    </section>
  );
}

const Index = () => {
  return (
    <main className="min-h-screen bg-background pb-16 lg:pb-0">
      <TopBar />
      <Hero />
      <VideoEmbed />
      <PainPoints />
      <JobGuarantee />
      <WhyParents />
      <WhyStudents />
      <SuccessVision />
      <EntranceTest />
      <Testimonials />
      <RegistrationForm />
      <FAQ />
      <Urgency />
      <Footer />

      <WhatsAppFloat />
      <StickyMobileCTA />
      <ExitIntentPopup />
    </main>
  );
};

export default Index;
