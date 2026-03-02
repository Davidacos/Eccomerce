"use client";

import Link from "next/link";
import { Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#0f0f0f" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/">
              <span className="text-3xl font-black uppercase tracking-widest text-white hover:text-accent transition-colors duration-200">
                GRVITY
              </span>
            </Link>
            <p className="mt-4 text-white/40 text-sm leading-relaxed max-w-[200px]">
              Construido para el impacto. Diseñado para el movimiento. Ropa
              urbana de primera.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {[
                {
                  Icon: Instagram,
                  href: "https://instagram.com",
                  label: "Instagram",
                },
                {
                  Icon: Twitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                },
                {
                  Icon: Youtube,
                  href: "https://youtube.com",
                  label: "YouTube",
                },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/40 hover:text-accent transition-colors duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-5">
              Tienda
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                "Camisetas",
                "Buzos",
                "Gorras",
                "Pantalones",
                "Nuevos Lanzamientos",
                "Más Vendidos",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/shop"
                    className="text-sm text-white/60 hover:text-accent transition-colors duration-200 font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-5">
              Info
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                "Sobre GRVITY",
                "Guía de Tallas",
                "Envíos y Devoluciones",
                "Preguntas Frecuentes",
                "Prensa",
                "Sostenibilidad",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/#about"
                    className="text-sm text-white/60 hover:text-accent transition-colors duration-200 font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-5">
              Boletín
            </h3>
            <p className="text-sm text-white/50 leading-relaxed mb-4">
              Sé el primero en saberlo. Sin spam, nunca.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                type="email"
                placeholder="tu@correo.com"
                required
                className="flex-1 bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none focus:shadow-none transition-all duration-200"
              />
              <button
                type="submit"
                className="bg-accent text-accent-foreground font-bold uppercase text-xs tracking-widest px-4 py-2.5 hover:shadow-[0_0_20px_rgba(250,204,21,0.4)] transition-shadow duration-200 whitespace-nowrap"
              >
                Unirme
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/30 uppercase tracking-widest">
            © {year} GRVITY. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            {["Política de Privacidad", "Términos de Servicio", "Cookies"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-[11px] text-white/30 hover:text-white/60 uppercase tracking-widest transition-colors duration-200"
                >
                  {item}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
