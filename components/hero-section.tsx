"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 2; // Slide 0: Urbano, Slide 1: Mundial

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 7000); // 7s per slide
    return () => clearInterval(timer);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const springContentY = useSpring(contentY, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden"
      aria-label="Hero"
    >
      {/* Slider Backgrounds */}
      <AnimatePresence mode="wait">
        {currentSlide === 0 ? (
          <motion.div
            key="slide-urban"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ y: videoY, scale }}
            className="absolute inset-0 w-full h-[115%] -top-[7%]"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          </motion.div>
        ) : (
          <motion.div
            key="slide-mundial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{ y: videoY, scale }}
            className="absolute inset-0 w-full h-[115%] -top-[7%] bg-black flex items-center justify-center overflow-hidden"
          >
            {/* Background Tricolor for Mundial */}
            <div className="absolute inset-0 opacity-40">
              <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#FFCD00] rounded-full mix-blend-screen filter blur-[100px]" />
              <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-[#003087] rounded-full mix-blend-screen filter blur-[100px]" />
              <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-[#C8102E] rounded-full mix-blend-screen filter blur-[100px]" />
            </div>
            {/* Textura de fondo (estadio/grama/balon) o simplemente oscuro elegante */}
            <div className="absolute inset-0 mix-blend-overlay opacity-30 bg-[url('https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=1920&q=80')] bg-cover bg-center grayscale" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Multi-layer overlay */}
      <div className="absolute inset-0 bg-[#0f0f0f]/50" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,15,15,0.2) 0%, rgba(15,15,15,0.3) 50%, rgba(15,15,15,0.85) 100%)",
        }}
      />

      {/* Tono amarillo Colombia */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 60% 40%, rgba(255,210,0,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Noise grain */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content con parallax */}
      <motion.div
        style={{ y: springContentY, opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4"
      >
        {/* Main headline - Dinámico basado en slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden flex flex-col items-center"
          >
            <h1
              className="font-black uppercase text-balance py-10 mt-10"
              style={{
                fontSize: "clamp(3.5rem, 13vw, 11rem)",
                lineHeight: "0.88",
                letterSpacing: "-0.03em",
              }}
            >
              {currentSlide === 0 ? (
                <>
                  <span className="block text-white">ESTILO QUE</span>
                  <span className="block text-[#FACC15]">TRASCIENDE.</span>
                </>
              ) : (
                <>
                  <span className="block text-white">LA PASIÓN</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FFCD00] via-[#003087] to-[#C8102E]">
                    NOS UNE.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-7 text-white/55 text-sm sm:text-base font-medium tracking-[0.35em] uppercase">
              {currentSlide === 0
                ? "Gorras · Camisetas Urbanas Premium"
                : "Colección Mundial 2026 · Edición Limitada"}
            </p>

            {/* CTAs */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link
                href={currentSlide === 0 ? "/shop" : "/#mundial"}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-3 bg-white text-black font-black uppercase tracking-widest text-sm px-8 py-4 transition-all duration-300 hover:scale-[1.03]"
              >
                {currentSlide === 1 && (
                  <span className="absolute inset-0 bg-gradient-to-r from-[#FFCD00] via-[#003087] to-[#C8102E] opacity-90 group-hover:opacity-100 transition-opacity" />
                )}
                <span
                  className={`relative z-10 flex items-center gap-3 ${currentSlide === 1 ? "text-white" : ""}`}
                >
                  {currentSlide === 0 ? "Ir a la Tienda" : "Ver Tricolor"}
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.35 }}
          className="mt-16 flex items-center gap-8 sm:gap-14"
        >
          {[
            { num: "3", label: "Categorías" },
            { num: "100%", label: "Algodón Premium" },
            { num: "4.8★", label: "Calificación" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-white font-black text-xl sm:text-2xl tracking-tight">
                {s.num}
              </span>
              <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-medium">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-3 z-30">
          {[0, 1].map((index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                currentSlide === index
                  ? "bg-[#FACC15] w-8"
                  : "bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-white/35" />
        </motion.div>
      </motion.div>

      {/* Bottom edge accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 h-px bg-accent/40 z-20 origin-left"
      />
    </section>
  );
}
