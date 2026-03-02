export type Category = {
  id: number
  name: string
  slug: string
}

export type Product = {
  id: number
  name: string
  slug: string
  price: number
  category_id: number
  category: string
  colors: string[]
  sizes: string[]
  images: string[]
  description: string
  rating: number
  review_count: number
  is_new: boolean
  is_best_seller: boolean
  tags: string[]
}

export type Review = {
  id: number
  product_id: number
  user_id: number
  user_name: string
  rating: number
  comment: string
  created_at: string
}

export type User = {
  id: number
  name: string
  email: string
  password: string
}

export const categories: Category[] = [
  { id: 1, name: 'Gorras', slug: 'gorras' },
  { id: 2, name: 'Camisetas Urbanas', slug: 'camisetas-urbanas' },
  { id: 3, name: 'Camisetas Colombia', slug: 'camisetas-colombia' },
]

export const products: Product[] = [
  // ── GORRAS ──────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Gorra Street Classic',
    slug: 'gorra-street-classic',
    price: 65000,
    category_id: 1,
    category: 'Gorras',
    colors: ['Negro', 'Blanco', 'Gris'],
    sizes: ['Talla Única'],
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=800&q=80',
    ],
    description:
      'Gorra six-panel estructura premium con logo bordado. Cierre snapback ajustable. Diseñada para la calle, hecha para durar.',
    rating: 4.8,
    review_count: 134,
    is_new: false,
    is_best_seller: true,
    tags: ['gorra', 'snapback', 'urbano'],
  },
  {
    id: 2,
    name: 'Gorra Trucker Urbana',
    slug: 'gorra-trucker-urbana',
    price: 60000,
    category_id: 1,
    category: 'Gorras',
    colors: ['Negro', 'Caqui', 'Camo'],
    sizes: ['Talla Única'],
    images: [
      'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=800&q=80',
      'https://images.unsplash.com/photo-1620800299994-4ad3c20e8e75?w=800&q=80',
    ],
    description:
      'Trucker con panel trasero de malla para ventilación. Parche frontal bordado en 3D. Ideal para el día a día urbano.',
    rating: 4.6,
    review_count: 89,
    is_new: true,
    is_best_seller: false,
    tags: ['trucker', 'malla', 'skate'],
  },
  {
    id: 3,
    name: 'Gorra 5 Panel Flow',
    slug: 'gorra-5-panel-flow',
    price: 55000,
    category_id: 1,
    category: 'Gorras',
    colors: ['Negro', 'Bone'],
    sizes: ['Talla Única'],
    images: [
      'https://images.unsplash.com/photo-1511820579936-001f06daab73?w=800&q=80',
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80',
    ],
    description:
      'Cinco paneles, perfil bajo y sin estructura. Algodón lavado para un look de segunda mano que nunca pasa de moda.',
    rating: 4.5,
    review_count: 62,
    is_new: false,
    is_best_seller: false,
    tags: ['five-panel', 'minimal', 'low-profile'],
  },

  // ── CAMISETAS URBANAS ────────────────────────────────────────────────────────
  {
    id: 4,
    name: 'Tee Core Urbana',
    slug: 'tee-core-urbana',
    price: 85000,
    category_id: 2,
    category: 'Camisetas Urbanas',
    colors: ['Negro', 'Blanco', 'Cemento'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80',
    ],
    description:
      'Camiseta heavyweight 320gsm, hombros caídos para silueta auténtica de skate. Corte oversize, algodón pre-encogido. Branding mínimo, presencia máxima.',
    rating: 4.9,
    review_count: 201,
    is_new: false,
    is_best_seller: true,
    tags: ['oversize', 'heavyweight', 'esencial'],
  },
  {
    id: 5,
    name: 'Tee Drop Shoulder Gráfica',
    slug: 'tee-drop-shoulder-grafica',
    price: 95000,
    category_id: 2,
    category: 'Camisetas Urbanas',
    colors: ['Negro', 'Blanco'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80',
    ],
    description:
      'Corte drop shoulder con doble costura en ruedo crudo. Gráfica serigrafía en la espalda. 100% algodón ringspun heavyweight.',
    rating: 4.7,
    review_count: 115,
    is_new: true,
    is_best_seller: false,
    tags: ['grafica', 'oversize', 'serigrafía'],
  },
  {
    id: 6,
    name: 'Tee Street Washed',
    slug: 'tee-street-washed',
    price: 80000,
    category_id: 2,
    category: 'Camisetas Urbanas',
    colors: ['Negro Lavado', 'Gris Vintage', 'Verde Menta'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
    ],
    description:
      'Acabado ácido washed para ese look usado desde el primer día. Tejido suave al tacto, ideal para el calor urbano.',
    rating: 4.6,
    review_count: 78,
    is_new: true,
    is_best_seller: false,
    tags: ['washed', 'vintage', 'soft'],
  },

  // ── CAMISETAS COLOMBIA MUNDIAL 2026 ─────────────────────────────────────────
  {
    id: 7,
    name: 'Colombia WC2026 — Edición Local',
    slug: 'colombia-wc2026-local',
    price: 120000,
    category_id: 3,
    category: 'Camisetas Colombia',
    colors: ['Amarillo', 'Azul'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80',
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
    ],
    description:
      'Camiseta edición especial Mundial 2026. Diseño urbano inspirado en los colores de la Tricolor. Tela técnica transpirable — del parche al estadio sin dejar de verse fire.',
    rating: 5.0,
    review_count: 318,
    is_new: false,
    is_best_seller: true,
    tags: ['colombia', 'mundial', '2026', 'tricolor'],
  },
  {
    id: 8,
    name: 'Colombia WC2026 — Edición Visitante',
    slug: 'colombia-wc2026-visitante',
    price: 120000,
    category_id: 3,
    category: 'Camisetas Colombia',
    colors: ['Azul Oscuro', 'Blanco'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
      'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&q=80',
    ],
    description:
      'La versión visitante para el Mundial 2026. Azul profundo con detalles dorados. Homenaje a la garra colombiana en cada costura.',
    rating: 4.9,
    review_count: 243,
    is_new: true,
    is_best_seller: true,
    tags: ['colombia', 'mundial', '2026', 'visitante'],
  },
  {
    id: 9,
    name: 'Colombia WC2026 — Street Edition',
    slug: 'colombia-wc2026-street',
    price: 105000,
    category_id: 3,
    category: 'Camisetas Colombia',
    colors: ['Amarillo', 'Negro'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
    ],
    description:
      'Fusión del look urbano con el orgullo Tricolor. Oversize fit, diseño callejero con escudo estilizado. Disponible solo para el Mundial.',
    rating: 4.8,
    review_count: 156,
    is_new: true,
    is_best_seller: false,
    tags: ['colombia', 'street', 'oversize', 'mundial'],
  },
]

export const reviews: Review[] = [
  {
    id: 1,
    product_id: 7,
    user_id: 1,
    user_name: 'Sebastián V.',
    rating: 5,
    comment: 'La camiseta de Colombia está increíble, la calidad es de otro nivel y los colores no destiñen.',
    created_at: '2026-01-15',
  },
  {
    id: 2,
    product_id: 4,
    user_id: 2,
    user_name: 'Juliana M.',
    rating: 5,
    comment: 'La tee core urbana es la más cómoda que he tenido. El corte oversize queda perfecto.',
    created_at: '2026-02-01',
  },
  {
    id: 3,
    product_id: 1,
    user_id: 3,
    user_name: 'Diego R.',
    rating: 4,
    comment: 'Gorra bien hecha, el bordado es preciso. Me la pongo todos los días para montar tabla.',
    created_at: '2026-01-20',
  },
  {
    id: 4,
    product_id: 8,
    user_id: 1,
    user_name: 'Sebastián V.',
    rating: 5,
    comment: 'La visitante del Mundial es una chimba. El azul oscuro con dorado queda de lujo.',
    created_at: '2026-02-10',
  },
  {
    id: 5,
    product_id: 5,
    user_id: 4,
    user_name: 'Valentina C.',
    rating: 5,
    comment: 'La gráfica en la espalda es brutal. Calidad premium, vale cada peso.',
    created_at: '2026-02-15',
  },
  {
    id: 6,
    product_id: 9,
    user_id: 2,
    user_name: 'Juliana M.',
    rating: 5,
    comment: 'Colombia Street Edition — esa es la que TODOS preguntan dónde la compré. Top.',
    created_at: '2026-02-20',
  },
]

export const users: User[] = [
  { id: 1, name: 'Sebastián V.', email: 'seba@example.com', password: 'hashed_pw_1' },
  { id: 2, name: 'Juliana M.', email: 'juli@example.com', password: 'hashed_pw_2' },
  { id: 3, name: 'Diego R.', email: 'diego@example.com', password: 'hashed_pw_3' },
  { id: 4, name: 'Valentina C.', email: 'vale@example.com', password: 'hashed_pw_4' },
]

export const testimonials = [
  {
    id: 1,
    name: 'Sebastián V.',
    location: 'Bogotá, Colombia',
    rating: 5,
    comment: 'La camiseta de Colombia para el Mundial es fuego. Calidad brutal, orgulloso de usarla en el parque y en el estadio.',
    avatar: 'SV',
  },
  {
    id: 2,
    name: 'Juliana M.',
    location: 'Medellín, Colombia',
    rating: 5,
    comment: 'Las tees urbanas son de otro nivel. Me las pongo para todo — skate, salir, lo que sea. Siempre se ven bien.',
    avatar: 'JM',
  },
  {
    id: 3,
    name: 'Diego R.',
    location: 'Cali, Colombia',
    rating: 5,
    comment: 'La gorra trucker es mi favorita. Cómoda, ajustable y el diseño grita calle. Nadie más la tiene.',
    avatar: 'DR',
  },
  {
    id: 4,
    name: 'Valentina C.',
    location: 'Barranquilla, Colombia',
    rating: 5,
    comment: 'Compré la Colombia Street Edition y no me la quito. Fusión perfecta entre lo urbano y el orgullo Tricolor.',
    avatar: 'VC',
  },
]

export const socialImages = [
  'https://images.unsplash.com/photo-1547119957-637f8679db1e?w=600&q=80',
  'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=600&q=80',
  'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
  'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&q=80',
  'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80',
]
