'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react'
import { useCart } from '@/context/cart-context'

export function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, total, itemCount, clearCart } = useCart()

  const handleWhatsApp = () => {
    if (items.length === 0) return

    const itemLines = items
      .map(
        (item) =>
          `• ${item.name} (${item.color}, ${item.size}) x${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`
      )
      .join('\n')

    const message = encodeURIComponent(
      `¡Hola! Quiero comprar:\n\n${itemLines}\n\nTotal: $${total.toFixed(2)}`
    )

    window.open(`https://wa.me/573001234567?text=${message}`, '_blank')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-background flex flex-col shadow-2xl"
            aria-label="Carrito de compras"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-foreground" />
                <h2 className="font-black uppercase tracking-widest text-sm text-foreground">
                  Carrito
                </h2>
                {itemCount > 0 && (
                  <span className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 leading-none">
                    {itemCount}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Cerrar carrito"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag size={40} className="text-border" />
                  <div>
                    <p className="font-bold uppercase tracking-widest text-sm text-foreground mb-1">
                      Tu carrito está vacío
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Añade algunas prendas para empezar.
                    </p>
                  </div>
                </div>
              ) : (
                <ul className="flex flex-col gap-5">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 pb-5 border-b border-border last:border-0"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-24 flex-shrink-0 bg-secondary overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-sm text-foreground leading-tight">
                            {item.name}
                          </h3>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
                            aria-label={`Eliminar ${item.name}`}
                          >
                            <X size={14} />
                          </button>
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-1 uppercase tracking-wide">
                          {item.color} / {item.size}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          {/* Qty */}
                          <div className="flex items-center border border-border">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
                              aria-label="Disminuir cantidad"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-foreground">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <span className="font-black text-sm text-foreground">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-border bg-background">
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                    Subtotal
                  </span>
                  <span className="font-black text-lg text-foreground">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mb-5">
                  Envío calculado en el pago
                </p>

                {/* WhatsApp CTA */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold uppercase tracking-widest text-sm py-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-[1.01] mb-3"
                >
                  <MessageCircle size={16} />
                  Comprar por WhatsApp
                </button>

                <button
                  onClick={clearCart}
                  className="w-full text-[11px] text-muted-foreground hover:text-foreground uppercase tracking-widest font-medium transition-colors duration-200"
                >
                  Vaciar Carrito
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
