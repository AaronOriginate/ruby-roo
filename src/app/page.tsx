import { GSAPProvider } from '@/components/GSAPProvider';
import { SmoothScroll } from '@/components/SmoothScroll';
import { GrainOverlay } from '@/components/GrainOverlay';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { SocialProofBar } from '@/components/SocialProofBar';
import { AudienceRouter } from '@/components/AudienceRouter';
import { PathwaySection } from '@/components/PathwaySection';
import { DeliveryModels } from '@/components/DeliveryModels';
import { StoryCredibility } from '@/components/StoryCredibility';
import { TransformationSection } from '@/components/TransformationSection';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';
import { ImageBreak } from '@/components/ImageBreak';
import { AccessibilityWidget } from '@/components/AccessibilityWidget';
import { WhatsAppButton } from '@/components/WhatsAppButton';

/* ============================================================
   EDUCATION PATHWAY — full verbatim copy from homepage.md
   ============================================================ */
const educationParagraphs = [
  "IfATE is gone. The Growth and Skills Levy launches April 2026. Your programmes need redesigning \u2014 not tweaking.",
];

/* ============================================================
   STRATEGY PATHWAY — full verbatim copy from homepage.md
   ============================================================ */
const strategyParagraphs = [
  "You stopped being a business owner and started being a firefighter. You haven\u2019t thought strategically in months.",
];

export default function HomePage() {
  return (
    <GSAPProvider>
      <SmoothScroll>
        <Navigation />
        <main>
          <Hero />
          <SocialProofBar />
          <AudienceRouter />
          <PathwaySection
            id="education-pathway"
            label="EDUCATION"
            labelColor="accent"
            headline="Skills England is here. Your curriculum isn't ready."
            paragraphs={educationParagraphs}
            cta={{
              label: 'Work with us on education',
              href: '#how-we-work',
            }}
            ctaVariant="accent"
            sideImage="/images/education-online-laptops.jpg"
            imagePosition="left"
            statBox={true}
          />
          <PathwaySection
            id="strategy-pathway"
            label="STRATEGY"
            labelColor="muted"
            headline="You built this business. Now it runs you."
            paragraphs={strategyParagraphs}
            cta={{
              label: 'Work with us on strategy',
              href: '#how-we-work',
            }}
            ctaVariant="ghost"
            sideImage="/images/strategy-planning-board.jpg"
            imagePosition="right"
            pullQuote={{
              text: 'Action without direction is just exhaustion with extra steps.',
            }}
          />
          <ImageBreak src="/images/geometric-building.jpg" alt="Modern architecture" />
          <DeliveryModels />
          <ImageBreak src="/images/atmosphere-dark-office.jpg" alt="Building and creating" />
          <StoryCredibility />
          <ImageBreak src="/images/atmosphere-modern-office.jpg" alt="Clarity and focus" />
          <TransformationSection />
          <FinalCTA />
        </main>
        <Footer />
        <AccessibilityWidget />
        <WhatsAppButton />
        <GrainOverlay />
      </SmoothScroll>
    </GSAPProvider>
  );
}
