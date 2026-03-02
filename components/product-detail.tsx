"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, Plus, Minus, ShoppingCart } from "lucide-react";
import { type Product, type Review } from "@/lib/mock-data";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";

type ProductDetailProps = {
  product: Product;
  reviews: Review[];
};

export function ProductDetail({ product, reviews }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [showSizeError, setShowSizeError] = useState(false);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeError(true);
      return;
    }
    setShowSizeError(false);
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity,
      image: product.images[0],
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) return;
    setSubmitted(true);
    setReviewComment("");
    setReviewRating(5);
  };

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-bold hover:text-accent transition-colors duration-200"
        >
          <ChevronLeft size={14} />
          Volver a la Tienda
        </Link>
      </div>

      {/* Product */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[activeImage]}
                    alt={`${product.name} - vista ${activeImage + 1}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 h-24 overflow-hidden flex-shrink-0 transition-all duration-200 ${
                    activeImage === i
                      ? "ring-2 ring-accent ring-offset-1 ring-offset-background"
                      : "ring-1 ring-border hover:ring-accent"
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} miniatura ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-1">
              <p className="text-xs uppercase tracking-[0.4em] text-accent font-bold mb-2">
                {product.category}
              </p>
              <h1 className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground">
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-3 mb-5">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "fill-none text-muted-foreground"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-medium">
                {product.rating} ({product.review_count} reseñas)
              </span>
            </div>

            <p className="text-3xl font-black text-foreground mb-6">
              ${product.price}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
                Color: <span className="text-accent">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-all duration-150 ${
                      selectedColor === color
                        ? "border-accent bg-accent text-accent-foreground shadow-[0_0_10px_rgba(250,204,21,0.3)]"
                        : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
                Talla{" "}
                {showSizeError && (
                  <span className="text-destructive font-bold normal-case tracking-normal text-xs ml-2">
                    — Por favor selecciona una talla
                  </span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setShowSizeError(false);
                    }}
                    className={`min-w-[44px] h-11 px-3 text-xs font-bold uppercase tracking-wide border transition-all duration-150 ${
                      selectedSize === size
                        ? "border-accent bg-accent text-accent-foreground shadow-[0_0_10px_rgba(250,204,21,0.3)]"
                        : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
                Cantidad
              </p>
              <div className="inline-flex items-center border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
                  aria-label="Disminuir cantidad"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center font-black text-foreground">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
                  aria-label="Aumentar cantidad"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 bg-accent text-accent-foreground font-black uppercase tracking-widest text-sm py-5 transition-all duration-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] hover:scale-[1.01] active:scale-[0.99]"
            >
              <ShoppingCart size={16} />
              Añadir al Carrito — ${(product.price * quantity).toFixed(2)}
            </button>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-widest text-muted-foreground border border-border px-2 py-1 font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-20 pt-14 border-t border-border">
          <h2 className="text-3xl font-black uppercase tracking-tight mb-10">
            Reseñas
            <span className="text-accent ml-3 text-lg">({reviews.length})</span>
          </h2>

          {reviews.length === 0 ? (
            <p className="text-muted-foreground text-sm mb-10">
              Aún no hay reseñas. Sé el primero en opinar sobre este producto.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-secondary p-6 border border-border"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        className={
                          i < review.rating
                            ? "fill-accent text-accent"
                            : "fill-none text-muted-foreground"
                        }
                      />
                    ))}
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-4 italic">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-foreground">
                      {review.user_name}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {review.created_at}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Leave a review */}
          <div className="max-w-xl">
            <h3 className="text-lg font-black uppercase tracking-tight mb-6">
              Deja una Reseña
            </h3>

            {!isAuthenticated ? (
              <div className="bg-secondary p-6 border border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  Debes iniciar sesión para dejar una reseña.
                </p>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold uppercase tracking-widest text-xs px-6 py-3 hover:shadow-[0_0_20px_rgba(250,204,21,0.4)] transition-shadow"
                >
                  Iniciar Sesión
                </Link>
              </div>
            ) : submitted ? (
              <div className="bg-accent/10 border border-accent p-6">
                <p className="text-sm font-bold text-accent uppercase tracking-widest">
                  Reseña enviada — ¡gracias!
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleReviewSubmit}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground">
                    Rating
                  </label>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setReviewRating(i + 1)}
                        className="transition-colors duration-150"
                        aria-label={`Rate ${i + 1} stars`}
                      >
                        <Star
                          size={22}
                          className={
                            i < reviewRating
                              ? "fill-accent text-accent"
                              : "fill-none text-border hover:text-accent"
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="review-comment"
                    className="text-xs font-bold uppercase tracking-widest text-foreground"
                  >
                    Comentario
                  </label>
                  <textarea
                    id="review-comment"
                    required
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Comparte tu opinión sobre este producto..."
                    className="bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="self-start bg-foreground text-background font-bold uppercase tracking-widest text-xs px-8 py-4 transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_20px_rgba(250,204,21,0.4)]"
                >
                  Enviar Reseña
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Sticky mobile add to cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 p-4 bg-background border-t border-border">
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-3 bg-accent text-accent-foreground font-black uppercase tracking-widest text-sm py-4 hover:shadow-[0_0_25px_rgba(250,204,21,0.5)] transition-shadow"
        >
          <ShoppingCart size={16} />
          Añadir al Carrito — ${(product.price * quantity).toFixed(2)}
        </button>
      </div>
    </div>
  );
}
