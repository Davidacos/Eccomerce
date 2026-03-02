import { Suspense } from "react";
import dynamic from "next/dynamic";
import { WorldCupSection } from "@/components/world-cup-section";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { MobileBottomNav } from "@/components/mobile-nav";

// ── Lazy loading de secciones debajo del fold ──────────────────────────────────
const BestSellersSection = dynamic(
  () =>
    import("@/components/home-sections").then((m) => ({
      default: m.BestSellersSection,
    })),
  { loading: () => <SectionSkeleton /> },
);
const NewArrivalsSection = dynamic(
  () =>
    import("@/components/home-sections").then((m) => ({
      default: m.NewArrivalsSection,
    })),
  { loading: () => <SectionSkeleton /> },
);
const BrandStorySection = dynamic(
  () =>
    import("@/components/home-sections").then((m) => ({
      default: m.BrandStorySection,
    })),
  { loading: () => <SectionSkeleton tall /> },
);
const TestimonialsSection = dynamic(
  () =>
    import("@/components/home-sections").then((m) => ({
      default: m.TestimonialsSection,
    })),
  { loading: () => <SectionSkeleton /> },
);
const SocialSection = dynamic(
  () =>
    import("@/components/home-sections").then((m) => ({
      default: m.SocialSection,
    })),
  { loading: () => <SectionSkeleton /> },
);
const ContactSection = dynamic(
  () =>
    import("@/components/home-sections").then((m) => ({
      default: m.ContactSection,
    })),
  { loading: () => <SectionSkeleton /> },
);

// Skeleton minimalista para fallback
function SectionSkeleton({ tall = false }: { tall?: boolean }) {
  return (
    <div
      className={`w-full animate-pulse bg-secondary ${tall ? "h-96" : "h-64"}`}
      aria-hidden="true"
    />
  );
}

export default function HomePage() {
  return (
    // pb-16 en móvil para que la barra inferior no tape el contenido
    <main className="pb-0 md:pb-0">
      <Navbar />

      {/* Hero — carga inmediata (above the fold) */}
      <HeroSection />

      {/* World Cup Promo section */}
      <WorldCupSection />

      {/* Secciones lazy — cargan a medida que el usuario hace scroll */}
      <Suspense fallback={<SectionSkeleton />}>
        <BestSellersSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <NewArrivalsSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton tall />}>
        <BrandStorySection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <TestimonialsSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <SocialSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        {/* Padding bottom en móvil para que el formulario no quede tapado */}
        <div className="pb-16 md:pb-0">
          <ContactSection />
        </div>
      </Suspense>

      <Footer />
      <CartDrawer />
      <WhatsAppButton />

      {/* Barra de navegación inferior tipo app — solo en móvil */}
      <MobileBottomNav />
    </main>
  );
}
