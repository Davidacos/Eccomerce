"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Instagram } from "lucide-react";
import { products, testimonials, socialImages } from "@/lib/mock-data";
import { ProductCard } from "@/components/product-card";

/* ============================================================
   BEST SELLERS
============================================================ */
export function BestSellersSection() {
  const bestSellers = products.filter((p) => p.is_best_seller);

  return (
    <section
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-background"
      id="best-sellers"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-2">
              Colección
            </p>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-balance">
              Más Vendidos
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors duration-200 group"
          >
            Ver Todo
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {bestSellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors duration-200"
          >
            Ver Todo <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   NEW ARRIVALS
============================================================ */
export function NewArrivalsSection() {
  const newArrivals = products.filter((p) => p.is_new);

  return (
    <section
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-secondary"
      id="new-arrivals"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-2">
              Nuevo Ingreso
            </p>
            <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-balance">
              Novedades
            </h2>
          </div>
          <Link
            href="/shop?filter=new"
            className="hidden sm:flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors duration-200 group"
          >
            Ver Novedades{" "}
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {newArrivals.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BRAND STORY
============================================================ */
export function BrandStorySection() {
  return (
    <section
      id="about"
      className="relative py-28 lg:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundColor: "#0f0f0f" }}
    >
      {/* Neon accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-accent opacity-30" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-6">
              Nuestra Historia
            </p>
            <h2
              className="font-black uppercase text-white text-balance mb-8"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: "0.95",
                letterSpacing: "-0.02em",
              }}
            >
              NACIDOS
              <br />
              EN LA
              <br />
              <span className="text-accent neon-text-glow">CALLE.</span>
            </h2>
            <p className="text-white/60 text-base leading-relaxed max-w-md mb-6">
              Somos una marca colombiana de ropa urbana. Gorras, tees y la
              colección especial de la Selección para el Mundial 2026. Cada
              pieza está pensada para moverse, para vivir la ciudad sin límites.
            </p>
            <p className="text-white/60 text-base leading-relaxed max-w-md mb-10">
              No seguimos tendencias — las creamos. La calle es nuestra
              inspiración y Colombia nuestro orgullo.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 border border-accent text-accent font-bold uppercase tracking-widest text-sm px-8 py-4 transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_30px_rgba(250,204,21,0.4)]"
            >
              Ver la Colección
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-px bg-white/10"
          >
            {[
              { num: "2019", label: "Fundados" },
              { num: "3", label: "Categorías" },
              { num: "100%", label: "Algodón Premium" },
              { num: "0", label: "Compromisos" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[#0f0f0f] p-8 lg:p-10 flex flex-col gap-2"
              >
                <span className="text-accent font-black text-4xl lg:text-5xl">
                  {stat.num}
                </span>
                <span className="text-white/50 text-xs uppercase tracking-widest font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-accent opacity-30" />
    </section>
  );
}

/* ============================================================
   TESTIMONIALS — Infinite Marquee
============================================================ */
function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="flex-shrink-0 w-[320px] sm:w-[360px] bg-secondary border border-border p-6 mx-3 hover:border-accent transition-colors duration-300">
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, j) => (
          <Star
            key={j}
            size={13}
            className={
              j < t.rating
                ? "fill-accent text-accent"
                : "fill-none text-muted-foreground"
            }
          />
        ))}
      </div>
      <p className="text-foreground/80 text-sm leading-relaxed mb-6 italic">
        &ldquo;{t.comment}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-foreground text-background text-xs font-black flex items-center justify-center">
          {t.avatar}
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">{t.name}</p>
          <p className="text-[10px] text-muted-foreground">{t.location}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  // Duplicate for seamless loop
  const doubled = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-2">
            Reseñas
          </p>
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight">
            Lo Que Dicen
          </h2>
        </motion.div>
      </div>

      {/* Marquee row 1 — left */}
      <div className="relative mb-4">
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--background), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, var(--background), transparent)",
          }}
        />

        <motion.div
          className="flex"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} t={t} />
          ))}
        </motion.div>
      </div>

      {/* Marquee row 2 — right (opposite direction) */}
      <div className="relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--background), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, var(--background), transparent)",
          }}
        />

        <motion.div
          className="flex"
          animate={{ x: ["-33.333%", "0%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[...doubled].reverse().map((t, i) => (
            <TestimonialCard key={`row2-${i}`} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   SOCIAL GRID
============================================================ */
export function SocialSection() {
  return (
    <section
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#1c1c1c" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-2">
            Síguenos
          </p>
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-white">
            @GRVITY
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-1">
          {socialImages.map((src, i) => (
            <motion.a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="relative aspect-square overflow-hidden group"
              aria-label={`View Instagram post ${i + 1}`}
            >
              <Image
                src={src}
                alt={`GRVITY Instagram post ${i + 1}`}
                fill
                sizes="(max-width: 640px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-colors duration-300 flex items-center justify-center">
                <Instagram
                  size={24}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/60 hover:text-accent transition-colors duration-200 text-sm font-bold uppercase tracking-widest"
          >
            <Instagram size={16} />
            Síguenos en Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT
============================================================ */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-secondary"
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-2">
            Escríbenos
          </p>
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-balance">
            Contáctanos
          </h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-xs font-bold uppercase tracking-widest text-foreground"
              >
                Nombre
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Tu nombre"
                className="bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-xs font-bold uppercase tracking-widest text-foreground"
              >
                Correo
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="tu@correo.com"
                className="bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="text-xs font-bold uppercase tracking-widest text-foreground"
            >
              Mensaje
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              placeholder="¿En qué te podemos ayudar?"
              className="bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            className="self-start mt-2 bg-foreground text-background font-bold uppercase tracking-widest text-sm px-10 py-4 transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_25px_rgba(250,204,21,0.5)]"
          >
            Enviar Mensaje
          </button>
        </motion.form>
      </div>
    </section>
  );
}
