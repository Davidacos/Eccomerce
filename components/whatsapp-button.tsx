'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'

const WA_NUMBER = '573001234567'
const WA_DEFAULT_MSG = encodeURIComponent(
  'Hola! Me interesa conocer más sobre los productos de GRVITY.'
)

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false)
  const [tooltipOpen, setTooltipOpen] = useState(false)

  // Show after slight delay so it doesn't flash on load
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1800)
    return () => clearTimeout(t)
  }, [])

  // Auto-show tooltip once after 4s
  useEffect(() => {
    const t = setTimeout(() => {
      setTooltipOpen(true)
      setTimeout(() => setTooltipOpen(false), 4000)
    }, 4000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {tooltipOpen && (
              <motion.div
                initial={{ opacity: 0, x: 10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-2 bg-white text-foreground text-sm font-medium px-4 py-3 shadow-xl max-w-[220px] border border-border"
              >
                <span className="leading-snug">
                  Hola! Escríbenos por WhatsApp.
                </span>
                <button
                  onClick={() => setTooltipOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 mt-px"
                  aria-label="Dismiss"
                >
                  <X size={14} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Button */}
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${WA_DEFAULT_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            onMouseEnter={() => setTooltipOpen(true)}
            onMouseLeave={() => setTooltipOpen(false)}
            className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white shadow-[0_4px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_4px_32px_rgba(37,211,102,0.65)] hover:scale-110 transition-all duration-300 rounded-full"
          >
            {/* Pulse ring */}
            <motion.span
              className="absolute inset-0 rounded-full bg-[#25D366]"
              animate={{ scale: [1, 1.5], opacity: [0.35, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            />
            <MessageCircle size={26} className="relative z-10" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
