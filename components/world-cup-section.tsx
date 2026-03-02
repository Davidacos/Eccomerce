'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import { products } from '@/lib/mock-data'
import { useCart } from '@/context/cart-context'

export function WorldCupSection() {
  const { addItem } = useCart()

  // Find Colombia shirts
  const colombiaProducts = products.filter(
    (p) => p.category === 'Camisetas Colombia'
  ).slice(0, 3)

  const handleQuickAdd = (product: any, e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      color: product.colors[0],
      size: product.sizes[0],
      quantity: 1,
      image: product.images[0],
    })
  }

  return (
    <section id="mundial" className="relative py-24 lg:py-32 overflow-hidden bg-[#0f0f0f]">
      {/* Dynamic Background with Colombia Colors */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#FFCD00] rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-[#003087] rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-[#C8102E] rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Header Text */}
          <div className="w-full lg:w-1/3 flex flex-col justify-center items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#FFCD00] animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFCD00]">
                  Edición Limitada 2026
                </span>
              </div>
              <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tight text-white leading-none mb-6">
                Viste <br />
                La <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFCD00] via-[#003087] to-[#C8102E]">Tricolor</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-md">
                Prepara tu estilo urbano para el Mundial 2026. Colección exclusiva de camisetas de la selección Colombia con el toque GRVITY.
              </p>
              
              <Link
                href="/shop"
                className="group flex items-center justify-center gap-3 bg-white text-black font-black uppercase tracking-widest text-sm px-8 py-5 transition-all duration-300 hover:bg-[#FFCD00] hover:shadow-[0_0_30px_rgba(255,205,0,0.4)]"
              >
                Ver Colección
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Featured Products */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              {colombiaProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative"
                >
                  <Link href={`/shop/${product.slug}`} className="block">
                    {/* Image Container */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5 border border-white/10 mb-4">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Hover overlay + Quick Add */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <button
                          onClick={(e) => handleQuickAdd(product, e)}
                          className="w-full bg-[#FFCD00] text-black font-bold uppercase tracking-widest text-xs py-3.5 hover:shadow-[0_0_20px_rgba(255,205,0,0.5)] transition-shadow duration-200"
                        >
                          Agregar Rápido
                        </button>
                      </div>

                      {/* Tricolor Border Top */}
                      <div className="absolute top-0 left-0 w-full h-[3px] flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="h-full flex-1 bg-[#FFCD00]" />
                        <div className="h-full flex-1 bg-[#003087]" />
                        <div className="h-full flex-1 bg-[#C8102E]" />
                      </div>
                    </div>

                    {/* Info */}
                    <div>
                      <h3 className="text-white font-bold text-sm uppercase tracking-wide leading-tight group-hover:text-[#FFCD00] transition-colors mb-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className="font-black text-white/90">${product.price}</p>
                        <div className="flex items-center gap-1">
                          <Star size={12} className="fill-[#FFCD00] text-[#FFCD00]" />
                          <span className="text-xs text-white/50">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
