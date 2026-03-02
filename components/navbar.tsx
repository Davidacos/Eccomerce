"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Tienda", href: "/shop" },
  { label: "Mundial 2026", href: "/#mundial" },
  { label: "Nosotros", href: "/#about" },
  { label: "Contacto", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { openCart, itemCount } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        animate={{
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.98)"
            : "rgba(0,0,0,0)",
          boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.08)" : "none",
        }}
        transition={{ duration: 0.25 }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
          {/* Logo — siempre visible */}
          <Link href="/" className="relative z-10">
            <motion.span
              className={`text-2xl font-black tracking-widest uppercase transition-colors duration-300 ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              whileHover={{ opacity: 0.8 }}
            >
              GRVITY
            </motion.span>
          </Link>

          {/* Desktop Nav — oculto en móvil */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isMundial = link.label === "Mundial 2026";
              return (
                <li key={link.href}>
                  {isMundial ? (
                    <Link
                      href={link.href}
                      className="relative flex items-center justify-center px-4 py-2 font-bold uppercase tracking-widest text-xs overflow-hidden group rounded-sm"
                    >
                      {/* Sub-bg tricolor */}
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#FFCD00] via-[#003087] to-[#C8102E] opacity-90 group-hover:opacity-100 transition-opacity" />
                      {/* Texto */}
                      <span className="relative z-10 text-white drop-shadow-md">
                        {link.label}
                      </span>
                    </Link>
                  ) : (
                    <Link
                      href={link.href}
                      className={`text-sm font-semibold uppercase tracking-widest transition-colors duration-300 hover:text-accent relative group ${
                        scrolled ? "text-foreground" : "text-white"
                      }`}
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Acciones desktop — ocultas en móvil (la barra inferior cubre esas funciones) */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href={isAuthenticated ? "/account" : "/login"}
              className={`transition-colors duration-300 hover:text-accent ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label="Cuenta"
            >
              <User size={20} />
            </Link>

            <button
              onClick={openCart}
              className={`relative transition-colors duration-300 hover:text-accent ${
                scrolled ? "text-foreground" : "text-white"
              }`}
              aria-label={`Carrito (${itemCount} productos)`}
            >
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>
          </div>
        </nav>
      </motion.header>
    </>
  );
}
