export const MOCK_PRODUCTS = [
  { id:1,  name:'Prestige Chronograph',   price:299, originalPrice:399, category:'watches',     image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', badge:'new',  rating:4.8, reviews:124, stock:15, vendor:{ name:'TimeCraft', id:'v1' } },
  { id:2,  name:'Sapphire Sport Watch',   price:189, originalPrice:249, category:'watches',     image:'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400', badge:'sale', rating:4.5, reviews:89,  stock:8,  vendor:{ name:'TimeCraft', id:'v1' } },
  { id:3,  name:'Classic Leather Strap',  price:245, originalPrice:null, category:'watches',    image:'https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=400', badge:null,   rating:4.9, reviews:203, stock:22, vendor:{ name:'LuxTime', id:'v2' } },
  { id:4,  name:'Smart Elite Pro',        price:349, originalPrice:429, category:'electronics', image:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400', badge:'sale', rating:4.7, reviews:316, stock:5,  vendor:{ name:'TechVend', id:'v3' } },
  { id:5,  name:'Pro Soccer Ball',        price:45,  originalPrice:65,  category:'sports',      image:'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400', badge:'sale', rating:4.6, reviews:178, stock:50, vendor:{ name:'SportZone', id:'v5' } },
  { id:6,  name:'Football Jersey Elite',  price:75,  originalPrice:null, category:'sports',     image:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400', badge:null,   rating:4.4, reviews:92,  stock:18, vendor:{ name:'SportZone', id:'v5' } },
  { id:7,  name:'Minimal Steel Watch',    price:165, originalPrice:210, category:'watches',     image:'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400', badge:'sale', rating:4.3, reviews:67,  stock:12, vendor:{ name:'LuxTime', id:'v2' } },
  { id:8,  name:'Running Sneakers Pro',   price:120, originalPrice:160, category:'sports',      image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', badge:'new',  rating:4.5, reviews:145, stock:30, vendor:{ name:'SportZone', id:'v5' } },
]

export const MOCK_CATEGORIES = [
  { id:1, name:'Watches',     slug:'watches',     count:48,  image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
  { id:2, name:'Electronics', slug:'electronics', count:124, image:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600' },
  { id:3, name:'Sports',      slug:'sports',      count:86,  image:'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600' },
  { id:4, name:'Fashion',     slug:'fashion',     count:210, image:'https://media.gq-magazine.co.uk/photos/5d1392292eec66b4f341ea16/16:9/w_1920,c_limit/Suits-1-GQ-24Nov15-pr_b.jpg' },
  { id:5, name:'Accessories', slug:'accessories', count:73,  image:'https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600' },
]

// Categories available for vendor product creation (no food)
export const PRODUCT_CATEGORIES = [
  'Watches', 'Electronics', 'Sports', 'Fashion', 'Accessories',
]

export const MOCK_TESTIMONIALS = [
  { id:1, name:'Ahmed Hassan',     role:'Verified Buyer',  avatar:'https://i.pravatar.cc/80?img=11', rating:5, text:'ShopVerse has completely changed how I shop online. The product quality is outstanding and delivery was lightning fast!', product:'Prestige Chronograph' },
  { id:2, name:'Sarah Mitchell',   role:'Premium Member',  avatar:'https://i.pravatar.cc/80?img=20', rating:5, text:'Incredible selection and the vendor verification system gives me full confidence. Will definitely be back.',            product:'Smart Elite Pro' },
  { id:3, name:'Omar Al-Rashidi',  role:'Verified Buyer',  avatar:'https://i.pravatar.cc/80?img=33', rating:4, text:'The dark mode is great and the shopping experience feels premium from start to finish. Highly recommend.',              product:'Pro Soccer Ball' },
]

export const BRANDS = ['Nike', 'Rolex', 'Apple', 'Adidas', 'Samsung', 'Omega', 'Puma', 'Sony']
