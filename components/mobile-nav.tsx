"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, ShoppingBag, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();
  const { isAuthenticated } = useAuth();

  const accountHref = isAuthenticated ? "/account" : "/login";

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      aria-label="Navegación principal móvil"
      style={{
        background: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="flex items-stretch justify-around h-16">
        {/* Inicio */}
        <Link
          href="/"
          className="flex flex-col items-center justify-center gap-1 flex-1 relative group"
          aria-label="Inicio"
        >
          {pathname === "/" && (
            <motion.div
              layoutId="mobile-nav-indicator"
              className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <Home
            size={22}
            strokeWidth={pathname === "/" ? 2.5 : 1.8}
            className={`transition-colors duration-200 ${
              pathname === "/"
                ? "text-accent"
                : "text-white/45 group-hover:text-white/80"
            }`}
          />
          <span
            className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-200 ${
              pathname === "/"
                ? "text-accent"
                : "text-white/40 group-hover:text-white/70"
            }`}
          >
            Inicio
          </span>
        </Link>

        {/* Tienda */}
        <Link
          href="/shop"
          className="flex flex-col items-center justify-center gap-1 flex-1 relative group"
          aria-label="Tienda"
        >
          {pathname.startsWith("/shop") && (
            <motion.div
              layoutId="mobile-nav-indicator"
              className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <ShoppingBag
            size={22}
            strokeWidth={pathname.startsWith("/shop") ? 2.5 : 1.8}
            className={`transition-colors duration-200 ${
              pathname.startsWith("/shop")
                ? "text-accent"
                : "text-white/45 group-hover:text-white/80"
            }`}
          />
          <span
            className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-200 ${
              pathname.startsWith("/shop")
                ? "text-accent"
                : "text-white/40 group-hover:text-white/70"
            }`}
          >
            Tienda
          </span>
        </Link>

        {/* Mundial */}
        <Link
          href="/#mundial"
          className="flex flex-col items-center justify-center gap-1 flex-1 relative group"
          aria-label="Mundial 2026"
        >
          <div className="relative w-[22px] h-[22px] flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-[#FFCD00] opacity-50 group-hover:opacity-100 transition-opacity" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFCD00] animate-pulse" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFCD00]/70 group-hover:text-[#FFCD00] transition-colors duration-200">
            Mundial
          </span>
        </Link>

        {/* Carrito — botón central destacado */}
        <button
          onClick={openCart}
          className="flex flex-col items-center justify-center gap-1 flex-1 relative group"
          aria-label={`Carrito (${itemCount} productos)`}
        >
          {/* Dot de cantidad */}
          {itemCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-2 right-[calc(50%-18px)] bg-accent text-[#0f0f0f] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center z-10"
            >
              {itemCount > 9 ? "9+" : itemCount}
            </motion.span>
          )}
          <ShoppingCart
            size={22}
            strokeWidth={1.8}
            className="text-white/45 group-hover:text-white/80 transition-colors duration-200"
          />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40 group-hover:text-white/70 transition-colors duration-200">
            Carrito
          </span>
        </button>

        {/* Cuenta */}
        <Link
          href={accountHref}
          className="flex flex-col items-center justify-center gap-1 flex-1 relative group"
          aria-label="Cuenta"
        >
          {(pathname === "/login" || pathname === "/account") && (
            <motion.div
              layoutId="mobile-nav-indicator"
              className="absolute top-0 left-0 right-0 h-[2px] bg-accent"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <User
            size={22}
            strokeWidth={
              pathname === "/login" || pathname === "/account" ? 2.5 : 1.8
            }
            className={`transition-colors duration-200 ${
              pathname === "/login" || pathname === "/account"
                ? "text-accent"
                : "text-white/45 group-hover:text-white/80"
            }`}
          />
          <span
            className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-200 ${
              pathname === "/login" || pathname === "/account"
                ? "text-accent"
                : "text-white/40 group-hover:text-white/70"
            }`}
          >
            Cuenta
          </span>
        </Link>
      </div>
    </nav>
  );
}
