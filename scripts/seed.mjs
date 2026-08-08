/**
 * Seeds the Firestore database with the demo dataset used by the UI and creates
 * the vendor account for the admin panel.
 *
 * Usage: npm run seed
 * Requires FIREBASE_SERVICE_ACCOUNT, SEED_VENDOR_EMAIL and SEED_VENDOR_PASSWORD
 * in .env (see .env.example).
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'
import { applicationDefault, cert, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

function loadEnv() {
  const raw = readFileSync(resolve(process.cwd(), '.env'), 'utf8')

  for (const line of raw.split('\n')) {
    const match = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim())

    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2]
    }
  }
}

loadEnv()

const required = ['SEED_VENDOR_EMAIL', 'SEED_VENDOR_PASSWORD']
const missing = required.filter((key) => !process.env[key])

if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(', ')}. See .env.example.`)
}

const projectId = process.env.FIREBASE_PROJECT_ID ?? process.env.VITE_FIREBASE_PROJECT_ID

if (!projectId) {
  throw new Error('Set FIREBASE_PROJECT_ID (or VITE_FIREBASE_PROJECT_ID) in .env.')
}

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
  const serviceAccountPath = resolve(process.cwd(), process.env.FIREBASE_SERVICE_ACCOUNT)
  const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'))
  initializeApp({ credential: cert(serviceAccount), projectId })
} else {
  // Falls back to Application Default Credentials (`gcloud auth application-default login`).
  process.env.GOOGLE_CLOUD_QUOTA_PROJECT ??= projectId
  initializeApp({ credential: applicationDefault(), projectId })
}

const db = getFirestore()
const auth = getAuth()

const DAY = 86_400_000
const now = Date.now()

const CATEGORIES = [
  'Medicine',
  'Head',
  'Hand',
  'Dental Care',
  'Skin Care',
  'Eye Care',
  'Vitamins & Supplements',
  'Orthopedic Products',
  'Baby Care',
]

const PHOTOS = {
  bottle: '/products/bottle.svg',
  blister: '/products/blister.svg',
  tube: '/products/tube.svg',
  drops: '/products/drops.svg',
  capsules: '/products/capsules.svg',
  syringe: '/products/syringe.svg',
  cream: '/products/cream.svg',
  vitamin: '/products/vitamin.svg',
  baby: '/products/baby.svg',
}

const DESCRIPTION = [
  'Although it is typically considered safe, excessive consumption can lead to side effects. Consult a healthcare professional before using this product, especially if you are pregnant, nursing, or taking other medications.',
  'Medicinal Uses: supports the body with a balanced formula and helps reduce oxidative stress and inflammation.',
  'Warnings: keep out of reach of children, store below 25°C and do not use after the expiry date printed on the pack.',
].join('\n')

const STORES = [
  {
    name: 'Huge Sale',
    street: 'Albenia 683',
    city: 'Seoul',
    phone: '595-08-2102',
    isOpen: true,
    rating: 4.6,
  },
  {
    name: 'Tremblay and Schiller',
    street: 'Kretoria F45',
    city: 'Lagos',
    phone: '412-77-9051',
    isOpen: true,
    rating: 4.2,
  },
  {
    name: 'Fahey-Batz',
    street: 'Marsh Lane 12',
    city: 'Dublin',
    phone: '331-20-4478',
    isOpen: false,
    rating: 3.9,
  },
  {
    name: 'Huel LLC',
    street: 'Cedar Street 90',
    city: 'Toronto',
    phone: '778-55-1290',
    isOpen: true,
    rating: 4.8,
  },
  {
    name: 'Gerlach Group',
    street: 'Pine Avenue 41',
    city: 'Berlin',
    phone: '306-14-8823',
    isOpen: false,
    rating: 4.1,
  },
  {
    name: 'Kuhic and Sons',
    street: 'Bay Road 7',
    city: 'Sydney',
    phone: '204-63-7719',
    isOpen: true,
    rating: 4.4,
  },
  {
    name: 'Weber Pharmacy',
    street: 'Elm Court 152',
    city: 'Warsaw',
    phone: '918-42-6635',
    isOpen: true,
    rating: 4.0,
  },
  {
    name: 'Bahringer Health',
    street: 'Oak Street 3',
    city: 'Madrid',
    phone: '655-91-2244',
    isOpen: false,
    rating: 3.7,
  },
]

const PRODUCTS = [
  {
    name: 'Antimonium',
    brand: 'Structural (Fabrication)',
    category: 'Medicine',
    price: 24,
    stock: 120,
    photo: PHOTOS.blister,
    rating: 4.5,
    suppliers: 'Weber Pharma',
    discount: 70,
  },
  {
    name: 'Isopro Alcohol',
    brand: 'Roofing (Asphalt)',
    category: 'Hand',
    price: 54,
    stock: 80,
    photo: PHOTOS.bottle,
    rating: 4.2,
    suppliers: 'Gerlach Group',
    discount: 35,
  },
  {
    name: 'Occidentalis',
    brand: 'Fire Sprinkler System',
    category: 'Medicine',
    price: 239,
    stock: 45,
    photo: PHOTOS.syringe,
    rating: 4.7,
    suppliers: 'Kuhic and Sons',
    discount: 0,
  },
  {
    name: 'Octinoxate',
    brand: 'Eifs',
    category: 'Skin Care',
    price: 306,
    stock: 33,
    photo: PHOTOS.cream,
    rating: 4.1,
    suppliers: 'Bahringer Health',
    discount: 35,
  },
  {
    name: 'Metformin',
    brand: 'Eifs',
    category: 'Medicine',
    price: 354,
    stock: 60,
    photo: PHOTOS.blister,
    rating: 4.6,
    suppliers: 'Weber Pharma',
    discount: 0,
  },
  {
    name: 'Helminthos',
    brand: 'Overhead Doors',
    category: 'Vitamins & Supplements',
    price: 470,
    stock: 25,
    photo: PHOTOS.vitamin,
    rating: 4.4,
    suppliers: 'Gerlach Group',
    discount: 70,
  },
  {
    name: 'Moringa',
    brand: 'Roofing (Asphalt)',
    category: 'Vitamins & Supplements',
    price: 470,
    stock: 90,
    photo: PHOTOS.vitamin,
    rating: 4.9,
    suppliers: 'Kuhic and Sons',
    discount: 0,
  },
  {
    name: 'Dapsone',
    brand: 'Waterproofing & Caulking',
    category: 'Head',
    price: 520,
    stock: 18,
    photo: PHOTOS.blister,
    rating: 3.9,
    suppliers: 'Weber Pharma',
    discount: 35,
  },
  {
    name: 'Prednisone',
    brand: 'Soft Flooring and Base',
    category: 'Hand',
    price: 579,
    stock: 41,
    photo: PHOTOS.bottle,
    rating: 4.3,
    suppliers: 'Bahringer Health',
    discount: 0,
  },
  {
    name: 'Hydrochloride',
    brand: 'Framing (Wood)',
    category: 'Medicine',
    price: 582,
    stock: 12,
    photo: PHOTOS.capsules,
    rating: 4.0,
    suppliers: 'Gerlach Group',
    discount: 70,
  },
  {
    name: 'Alcohol',
    brand: 'Prefabricated Metal',
    category: 'Hand',
    price: 748,
    stock: 74,
    photo: PHOTOS.bottle,
    rating: 4.2,
    suppliers: 'Kuhic and Sons',
    discount: 0,
  },
  {
    name: 'Chlorhexidine',
    brand: 'Dental Systems',
    category: 'Dental Care',
    price: 132,
    stock: 55,
    photo: PHOTOS.tube,
    rating: 4.5,
    suppliers: 'Weber Pharma',
    discount: 35,
  },
  {
    name: 'Tetrahydrozoline',
    brand: 'Optic Care',
    category: 'Eye Care',
    price: 198,
    stock: 39,
    photo: PHOTOS.drops,
    rating: 4.6,
    suppliers: 'Bahringer Health',
    discount: 0,
  },
  {
    name: 'Ibuprofen',
    brand: 'Pain Relief Labs',
    category: 'Head',
    price: 88,
    stock: 210,
    photo: PHOTOS.blister,
    rating: 4.8,
    suppliers: 'Gerlach Group',
    discount: 70,
  },
  {
    name: 'Calcium 600 + D',
    brand: 'Bone Health',
    category: 'Vitamins & Supplements',
    price: 264,
    stock: 66,
    photo: PHOTOS.vitamin,
    rating: 4.7,
    suppliers: 'Kuhic and Sons',
    discount: 0,
  },
  {
    name: 'Panthenol Balm',
    brand: 'Baby Line',
    category: 'Baby Care',
    price: 176,
    stock: 48,
    photo: PHOTOS.baby,
    rating: 4.9,
    suppliers: 'Weber Pharma',
    discount: 35,
  },
  {
    name: 'Diclofenac Gel',
    brand: 'Ortho Systems',
    category: 'Orthopedic Products',
    price: 312,
    stock: 27,
    photo: PHOTOS.tube,
    rating: 4.1,
    suppliers: 'Bahringer Health',
    discount: 0,
  },
  {
    name: 'Magnesium B6',
    brand: 'Mineral Works',
    category: 'Vitamins & Supplements',
    price: 154,
    stock: 130,
    photo: PHOTOS.capsules,
    rating: 4.4,
    suppliers: 'Gerlach Group',
    discount: 70,
  },
  {
    name: 'Oxytocin Injection',
    brand: 'Clinical Supply',
    category: 'Medicine',
    price: 690,
    stock: 9,
    photo: PHOTOS.syringe,
    rating: 3.8,
    suppliers: 'Kuhic and Sons',
    discount: 0,
  },
  {
    name: 'Hand Sanitizer',
    brand: 'Clean Sure',
    category: 'Hand',
    price: 64,
    stock: 300,
    photo: PHOTOS.bottle,
    rating: 4.5,
    suppliers: 'Weber Pharma',
    discount: 35,
  },
]

const CUSTOMERS = [
  {
    name: 'Alex Shatov',
    email: 'alexshatov@gmail.com',
    address: 'Albenia 683, Seoul',
    phone: '595-08-2102',
    photo: '/avatars/a2.svg',
    spent: 2890.66,
  },
  {
    name: 'Philip Harbach',
    email: 'philip.h@gmail.com',
    address: 'Kretoria F45, Lagos',
    phone: '412-77-9051',
    photo: '/avatars/a3.svg',
    spent: 2767.04,
  },
  {
    name: 'Mirko Fisuk',
    email: 'mirkofisuk@gmail.com',
    address: 'Marsh Lane 12, Dublin',
    phone: '331-20-4478',
    photo: '/avatars/a4.svg',
    spent: 2996.0,
  },
  {
    name: 'Olga Semklo',
    email: 'olga.s@cool.design',
    address: 'Cedar Street 90, Toronto',
    phone: '778-55-1290',
    photo: '/avatars/a5.svg',
    spent: 1220.66,
  },
  {
    name: 'Burak Long',
    email: 'longburak@gmail.com',
    address: 'Pine Avenue 41, Berlin',
    phone: '306-14-8823',
    photo: '/avatars/a6.svg',
    spent: 1890.66,
  },
  {
    name: 'Maria Tkachuk',
    email: 'maria.tk@gmail.com',
    address: 'Bay Road 7, Sydney',
    phone: '204-63-7719',
    photo: '/avatars/a1.svg',
    spent: 3410.2,
  },
  {
    name: 'Nina Kovalenko',
    email: 'nina.kov@gmail.com',
    address: 'Elm Court 152, Warsaw',
    phone: '918-42-6635',
    photo: '/avatars/a2.svg',
    spent: 780.4,
  },
  {
    name: 'Diego Ramos',
    email: 'diego.ramos@gmail.com',
    address: 'Oak Street 3, Madrid',
    phone: '655-91-2244',
    photo: '/avatars/a3.svg',
    spent: 1544.9,
  },
]

const SUPPLIERS = [
  {
    name: 'Square',
    address: 'Albenia 683, Seoul',
    company: 'Weber Pharma',
    amount: 1200.88,
    status: 'Active',
  },
  {
    name: 'Andrew Miller',
    address: 'Kretoria F45, Lagos',
    company: 'Gerlach Group',
    amount: 890.5,
    status: 'Active',
  },
  {
    name: 'Sasha Kim',
    address: 'Marsh Lane 12, Dublin',
    company: 'Kuhic and Sons',
    amount: 430.0,
    status: 'Deactive',
  },
  {
    name: 'Nadia Petrenko',
    address: 'Cedar Street 90, Toronto',
    company: 'Bahringer Health',
    amount: 2140.75,
    status: 'Active',
  },
  {
    name: 'Tom Nowak',
    address: 'Pine Avenue 41, Berlin',
    company: 'Weber Pharma',
    amount: 660.3,
    status: 'Deactive',
  },
  {
    name: 'Lena Fischer',
    address: 'Bay Road 7, Sydney',
    company: 'Gerlach Group',
    amount: 1975.4,
    status: 'Active',
  },
  {
    name: 'Omar Haddad',
    address: 'Elm Court 152, Warsaw',
    company: 'Kuhic and Sons',
    amount: 512.6,
    status: 'Active',
  },
]

const TESTIMONIALS = [
  {
    author: 'Maria Tkachuk',
    avatar: '/avatars/a1.svg',
    rating: 5,
    text: 'I recently used this medical platform to book an appointment with a specialist, and I was impressed by how easy and user-friendly the process was. Highly recommended!',
  },
  {
    author: 'Olga Semklo',
    avatar: '/avatars/a5.svg',
    rating: 5,
    text: 'Ordering my prescription took two minutes and the courier arrived the same evening. The status updates were clear the whole way.',
  },
  {
    author: 'Philip Harbach',
    avatar: '/avatars/a3.svg',
    rating: 4,
    text: 'Prices are transparent and the pharmacy list made it simple to find a store near me that was still open late.',
  },
]

const PRODUCT_REVIEW_TEXTS = [
  'I have been using this product for a few weeks now. My energy levels are up, and I feel great. I followed the recommended dosage, and it seems to be a perfect addition to my daily routine.',
  'I tried this as part of my wellness regimen, and I have been pleasantly surprised by the results. My skin looks healthier, and I noticed an improvement in my digestion.',
  'Added it to my skincare routine, and the results are amazing. My skin feels smoother and more nourished. I was skeptical at first, but now I am a firm believer in its benefits.',
  'Delivery was quick and the packaging kept everything intact. The instructions on the leaflet were clear and easy to follow.',
  'Good value for the price. I would buy it again, although the taste took a little getting used to.',
]

const TRANSACTIONS = [
  { type: 'expense', title: 'Qonto billing', email: null, amount: -49.88 },
  {
    type: 'income',
    title: 'Cruip.com Market Ltd 70 Wilson St London',
    email: 'accounts@cruip.com',
    amount: 249.88,
  },
  { type: 'income', title: 'Notion Labs Inc', email: 'billing@notion.so', amount: 99.99 },
  { type: 'income', title: 'Market Cap Ltd', email: 'finance@marketcap.io', amount: 1200.88 },
  { type: 'error', title: 'App.com Market Ltd 70 Wilson St London', email: null, amount: 99.99 },
  { type: 'expense', title: 'App.com Market Ltd 70 Wilson St London', email: null, amount: -49.88 },
]

const ORDER_STATUSES = ['Confirmed', 'Pending', 'Shipping', 'Cancelled']

async function clearCollection(name) {
  const snapshot = await db.collection(name).get()

  if (snapshot.empty) {
    return
  }

  const batch = db.batch()
  snapshot.docs.forEach((document) => batch.delete(document.ref))
  await batch.commit()
}

async function seedVendor() {
  const email = process.env.SEED_VENDOR_EMAIL
  const password = process.env.SEED_VENDOR_PASSWORD

  let user

  try {
    user = await auth.getUserByEmail(email)
    await auth.updateUser(user.uid, { password, displayName: 'Store Vendor' })
  } catch (error) {
    if (error.code !== 'auth/user-not-found') {
      throw error
    }

    user = await auth.createUser({ email, password, displayName: 'Store Vendor' })
  }

  await db.collection('users').doc(user.uid).set({
    name: 'Store Vendor',
    email,
    role: 'vendor',
    phone: '595-08-2102',
    createdAt: now,
  })

  return user.uid
}

async function run() {
  const collections = [
    'stores',
    'products',
    'reviews',
    'customers',
    'suppliers',
    'orders',
    'transactions',
  ]

  for (const name of collections) {
    await clearCollection(name)
  }

  const storeBatch = db.batch()
  STORES.forEach((store) => {
    storeBatch.set(db.collection('stores').doc(), { ...store, nameLower: store.name.toLowerCase() })
  })
  await storeBatch.commit()

  const productIds = []
  const productBatch = db.batch()
  PRODUCTS.forEach((product, index) => {
    const ref = db.collection('products').doc()
    productIds.push({ id: ref.id, ...product })
    productBatch.set(ref, {
      ...product,
      category: CATEGORIES.includes(product.category) ? product.category : 'Medicine',
      nameLower: product.name.toLowerCase(),
      description: DESCRIPTION,
      createdAt: now - index * DAY,
    })
  })
  await productBatch.commit()

  const reviewBatch = db.batch()
  TESTIMONIALS.forEach((review, index) => {
    reviewBatch.set(db.collection('reviews').doc(), {
      ...review,
      productId: null,
      createdAt: now - index * DAY,
    })
  })

  productIds.forEach((product, productIndex) => {
    PRODUCT_REVIEW_TEXTS.forEach((text, reviewIndex) => {
      reviewBatch.set(db.collection('reviews').doc(), {
        productId: product.id,
        author: CUSTOMERS[(productIndex + reviewIndex) % CUSTOMERS.length].name,
        avatar: CUSTOMERS[(productIndex + reviewIndex) % CUSTOMERS.length].photo,
        text,
        rating: 4 + ((productIndex + reviewIndex) % 2),
        createdAt: now - (reviewIndex + 1) * 2 * DAY,
      })
    })
  })
  await reviewBatch.commit()

  const customerBatch = db.batch()
  CUSTOMERS.forEach((customer, index) => {
    customerBatch.set(db.collection('customers').doc(), {
      ...customer,
      nameLower: customer.name.toLowerCase(),
      registerDate: now - (index + 1) * 3 * DAY,
    })
  })
  await customerBatch.commit()

  const supplierBatch = db.batch()
  SUPPLIERS.forEach((supplier, index) => {
    supplierBatch.set(db.collection('suppliers').doc(), {
      ...supplier,
      nameLower: supplier.name.toLowerCase(),
      deliveryDate: now + (index + 1) * 2 * DAY,
    })
  })
  await supplierBatch.commit()

  const orderBatch = db.batch()
  CUSTOMERS.forEach((customer, index) => {
    const items = [
      productIds[index % productIds.length],
      productIds[(index + 3) % productIds.length],
    ]
    const products = items.map((product) => ({
      productId: product.id,
      name: product.name,
      photo: product.photo,
      price: product.price,
      quantity: 1 + (index % 3),
    }))
    const price = products.reduce((sum, item) => sum + item.price * item.quantity, 0)

    orderBatch.set(db.collection('orders').doc(), {
      userId: `seed-${index}`,
      userName: customer.name,
      userNameLower: customer.name.toLowerCase(),
      userEmail: customer.email,
      userPhoto: customer.photo,
      address: customer.address,
      products,
      orderDate: now - (index + 1) * DAY,
      price,
      status: ORDER_STATUSES[index % ORDER_STATUSES.length],
    })
  })
  await orderBatch.commit()

  const transactionBatch = db.batch()
  TRANSACTIONS.forEach((transaction, index) => {
    transactionBatch.set(db.collection('transactions').doc(), {
      ...transaction,
      date: now - index * 3_600_000,
    })
  })
  await transactionBatch.commit()

  const vendorUid = await seedVendor()

  console.log(
    [
      'Seed complete:',
      `  stores:       ${STORES.length}`,
      `  products:     ${PRODUCTS.length}`,
      `  reviews:      ${TESTIMONIALS.length + PRODUCTS.length * PRODUCT_REVIEW_TEXTS.length}`,
      `  customers:    ${CUSTOMERS.length}`,
      `  suppliers:    ${SUPPLIERS.length}`,
      `  orders:       ${CUSTOMERS.length}`,
      `  transactions: ${TRANSACTIONS.length}`,
      `  vendor uid:   ${vendorUid} (${process.env.SEED_VENDOR_EMAIL})`,
    ].join('\n'),
  )
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
