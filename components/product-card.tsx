"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import { type Product } from "@/lib/mock-data";
import { useCart } from "@/context/cart-context";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      color: product.colors[0],
      size: product.sizes[0],
      quantity: 1,
      image: product.images[0],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={`/shop/${product.slug}`} className="group block">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-secondary aspect-[4/5]">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.is_new && (
              <span className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-widest px-2 py-1">
                Nuevo
              </span>
            )}
            {product.is_best_seller && (
              <span className="bg-foreground text-background text-[10px] font-bold uppercase tracking-widest px-2 py-1">
                Más Vendido
              </span>
            )}
          </div>

          {/* Hover overlay + Quick Add */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-accent text-accent-foreground font-bold uppercase tracking-widest text-xs py-3.5 flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(250,204,21,0.5)] transition-shadow duration-200"
              aria-label={`Añadir ${product.name} al carrito`}
            >
              <ShoppingCart size={14} />
              Agregar Rápido
            </button>
          </div>

          {/* Neon border glow on hover */}
          <div className="absolute inset-0 border border-transparent group-hover:border-accent group-hover:shadow-[inset_0_0_20px_rgba(250,204,21,0.08)] transition-all duration-300 pointer-events-none" />
        </div>

        {/* Product Info */}
        <div className="pt-3 pb-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-1">
                {product.category}
              </p>
              <h3 className="font-bold text-foreground text-sm leading-tight group-hover:text-accent transition-colors duration-200">
                {product.name}
              </h3>
            </div>
            <p className="font-black text-foreground text-sm whitespace-nowrap">
              ${product.price}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  className={
                    i < Math.floor(product.rating)
                      ? "fill-accent text-accent"
                      : "fill-none text-muted-foreground"
                  }
                />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground font-medium">
              ({product.review_count})
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
