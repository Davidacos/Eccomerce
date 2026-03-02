import { notFound } from 'next/navigation'
import { products } from '@/lib/mock-data'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CartDrawer } from '@/components/cart-drawer'
import { ProductDetail } from '@/components/product-detail'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)
  if (!product) return {}
  return {
    title: `${product.name} — GRVITY`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)
  if (!product) notFound()

  const productReviews = (await import('@/lib/mock-data')).reviews.filter(
    (r) => r.product_id === product.id
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ProductDetail product={product} reviews={productReviews} />
      <Footer />
      <CartDrawer />
    </div>
  )
}
