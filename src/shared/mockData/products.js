const productCategories = [
  {
    _id: 'seeds',
    name: 'Hat giong',
    description: 'Hat giong lua, rau mau va cay an trai duoc chon loc cho nang suat on dinh.',
    icon: require('@/assets/images/icons/agriculture/plant.png')
  },
  {
    _id: 'fertilizers',
    name: 'Phan bon',
    description: 'Phan bon huu co, vi sinh va NPK phu hop cho nhieu giai doan sinh truong.',
    icon: require('@/assets/images/icons/agriculture/harvest.png')
  },
  {
    _id: 'irrigation',
    name: 'Tuoi tieu',
    description: 'Thiet bi tuoi tiet kiem nuoc cho vuon rau, nha kinh va cay an trai.',
    icon: require('@/assets/images/icons/agriculture/water.png')
  },
  {
    _id: 'plant-protection',
    name: 'Bao ve cay trong',
    description: 'Giai phap phong tru sau benh theo huong an toan va than thien moi truong.',
    icon: require('@/assets/images/icons/agriculture/insect.png')
  },
  {
    _id: 'rice-care',
    name: 'Cham soc lua',
    description: 'San pham va dung cu ho tro canh tac lua tu gieo sa den thu hoach.',
    icon: require('@/assets/images/icons/agriculture/rice.png')
  },
  {
    _id: 'tools',
    name: 'Dung cu nong nghiep',
    description: 'Dung cu cam tay va thiet bi nho giup cong viec tren dong ruong hieu qua hon.',
    icon: require('@/assets/images/icons/agriculture/hand.png')
  }
]

const products = [
  {
    _id: 'prd-001',
    name: 'Lua giong OM18',
    description: 'Giong lua chat luong cao, thoi gian sinh truong ngan va phu hop vung dong bang.',
    price: 165000,
    image: require('@/assets/images/products/product1.jpg'),
    category: productCategories[0],
    isFavorite: true,
    created_at: '2026-06-20T08:00:00.000Z'
  },
  {
    _id: 'prd-002',
    name: 'Hat giong ca chua F1',
    description: 'Ti le nay mam cao, trai deu mau, thich hop trong nha mang va vuon ho gia dinh.',
    price: 48000,
    image: require('@/assets/images/products/product2.jpg'),
    category: productCategories[0],
    isFavorite: false,
    created_at: '2026-06-18T08:00:00.000Z'
  },
  {
    _id: 'prd-003',
    name: 'Phan huu co vi sinh',
    description: 'Bo sung huu co, cai tao dat va tang he vi sinh co loi cho vung re.',
    price: 220000,
    image: require('@/assets/images/products/product3.jpg'),
    category: productCategories[1],
    isFavorite: true,
    created_at: '2026-06-15T08:00:00.000Z'
  },
  {
    _id: 'prd-004',
    name: 'NPK 16-16-8',
    description: 'Cong thuc can doi cho cay trong giai doan sinh truong than la.',
    price: 380000,
    image: require('@/assets/images/products/product4.jpg'),
    category: productCategories[1],
    isFavorite: true,
    created_at: '2026-06-12T08:00:00.000Z'
  },
  {
    _id: 'prd-005',
    name: 'Bo tuoi nho giot 20m',
    description: 'Bo tuoi tiet kiem nuoc, lap dat nhanh cho luong rau va vuon cay nho.',
    price: 310000,
    image: require('@/assets/images/products/product5.jpg'),
    category: productCategories[2],
    isFavorite: false,
    created_at: '2026-06-10T08:00:00.000Z'
  },
  {
    _id: 'prd-006',
    name: 'Bec phun suong nha kinh',
    description: 'Hat suong min, giup duy tri am do va giam nhiet trong khu trong co mai che.',
    price: 125000,
    image: require('@/assets/images/products/product6.jpg'),
    category: productCategories[2],
    isFavorite: true,
    created_at: '2026-06-08T08:00:00.000Z'
  },
  {
    _id: 'prd-007',
    name: 'Che pham nam doi khang',
    description: 'Ho tro phong benh vung re va than la theo huong sinh hoc.',
    price: 145000,
    image: require('@/assets/images/products/product7.jpg'),
    category: productCategories[3],
    isFavorite: false,
    created_at: '2026-06-05T08:00:00.000Z'
  },
  {
    _id: 'prd-008',
    name: 'Dung dich xua duoi con trung',
    description: 'Thanh phan co nguon goc thuc vat, phu hop cho vuon rau an la.',
    price: 96000,
    image: require('@/assets/images/products/product8.jpg'),
    category: productCategories[3],
    isFavorite: true,
    created_at: '2026-06-01T08:00:00.000Z'
  },
  {
    _id: 'prd-009',
    name: 'Bo kit do pH dat',
    description: 'Dung cu kiem tra nhanh do pH giup dieu chinh phan bon va nuoc tuoi kip thoi.',
    price: 275000,
    image: require('@/assets/images/products/product9.jpg'),
    category: productCategories[4],
    isFavorite: false,
    created_at: '2026-05-28T08:00:00.000Z'
  },
  {
    _id: 'prd-010',
    name: 'Binh phun ap luc 8L',
    description: 'Binh phun gon nhe, voi phun dieu chinh duoc cho cham soc cay trong hang ngay.',
    price: 195000,
    image: require('@/assets/images/products/product10.jpg'),
    category: productCategories[5],
    isFavorite: true,
    created_at: '2026-05-24T08:00:00.000Z'
  }
]

const normalizeProduct = (product) => ({
  ...product,
  createdAt: product.createdAt || product.created_at,
  updatedAt: product.updatedAt || product.updated_at
})

const getProductsByCategoryId = (categoryId) => (
  products
    .filter(product => product.category && product.category._id === categoryId)
    .map(normalizeProduct)
)

const getProductCategoryById = (categoryId) => (
  productCategories.find(category => category._id === categoryId)
)

export {
  productCategories,
  products,
  normalizeProduct,
  getProductsByCategoryId,
  getProductCategoryById
}
