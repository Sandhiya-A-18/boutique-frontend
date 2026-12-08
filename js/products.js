/* =====================================================================
   SAMPLE PRODUCT DATA  (backend illa - ellaa products-um inga thaan)
   Puthu product add panna oru { ... } block copy panni id maathi podunga.
   image: product-only Unsplash still-life URL (no faces / no people). featured:true na home page-la varum.
   ===================================================================== */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

const CATEGORIES = [
  { name: "Sarees",       image: U("1617038220319-276d3cfab638"), blurb: "Silk & zari classics" },
  { name: "Bridal Wear",  image: U("1605100804763-247f67b3557e"), blurb: "For your big day" },
  { name: "Kurtis",       image: U("1611652022419-a9419f74343d"), blurb: "Everyday elegance" },
  { name: "Dresses",      image: U("1602173574767-37ac01994b2a"), blurb: "Soft, flowing silhouettes" },
  { name: "Evening Wear", image: U("1599643478518-a784e5dc4c8f"), blurb: "Gowns & occasion wear" }
];

const PRODUCTS = [
  { id: 1, name: "Crimson Zari Silk Saree", category: "Sarees", price: 8499, mrp: 10999, fabric: "Pure Silk",
    sizes: ["Free Size"], colors: ["Crimson Red", "Gold"], image: U("1617038220319-276d3cfab638"), featured: true, rating: 4.8, reviews: 24,
    description: "A timeless crimson silk saree with rich gold zari work. Perfect for festivals, poojas and family functions. Blouse stitching available on request." },
  { id: 2, name: "Royal Red & Gold Bridal Saree", category: "Bridal Wear", price: 18999, mrp: 22999, fabric: "Banarasi Silk",
    sizes: ["Free Size"], colors: ["Red", "Gold"], image: U("1605100804763-247f67b3557e"), featured: true, rating: 5, reviews: 12,
    description: "Our signature bridal drape in classic red and gold. Heavy border, rich pallu, made to be remembered on your big day." },
  { id: 3, name: "Rose Paisley Cotton Kurti", category: "Kurtis", price: 1499, mrp: 1999, fabric: "Soft Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Rose Pink"], image: U("1611652022419-a9419f74343d"), featured: true, rating: 4.6, reviews: 41,
    description: "A breathable cotton kurti in a vibrant rose paisley print. Comfortable enough for everyday wear, pretty enough for festive days." },
  { id: 4, name: "Emerald Floral Maxi Dress", category: "Dresses", price: 3299, mrp: 4299, fabric: "Georgette",
    sizes: ["S", "M", "L", "XL"], colors: ["Emerald Green"], image: U("1602173574767-37ac01994b2a"), featured: true, rating: 4.7, reviews: 18,
    description: "A flowing emerald maxi dress with a graceful floral pattern. Light, elegant and easy to style for brunches and celebrations." },
  { id: 5, name: "Midnight Velvet Embroidered Gown", category: "Evening Wear", price: 12499, mrp: 15999, fabric: "Velvet",
    sizes: ["S", "M", "L", "XL"], colors: ["Midnight Blue"], image: U("1599643478518-a784e5dc4c8f"), featured: false, rating: 4.9, reviews: 9,
    description: "Deep midnight blue velvet with delicate embroidery. A show-stopping outfit for receptions, engagements and evening parties." },
  { id: 6, name: "Ivory Satin Evening Gown", category: "Evening Wear", price: 9999, mrp: 12499, fabric: "Satin",
    sizes: ["S", "M", "L"], colors: ["Ivory"], image: U("1611591437281-460bfbe1220a"), featured: false, rating: 4.7, reviews: 7,
    description: "A graceful ivory gown with a soft satin drape. Made for receptions, sangeet nights and quiet, elegant celebrations." },
  { id: 7, name: "Ivory Muse Summer Dress", category: "Dresses", price: 2799, mrp: 3499, fabric: "Linen Blend",
    sizes: ["XS", "S", "M", "L"], colors: ["Ivory"], image: U("1606760227091-3dd870d97f1d"), featured: false, rating: 4.5, reviews: 15,
    description: "A clean, minimal ivory dress in a breathable linen blend. Effortless for day outings, brunches and travel." },
  { id: 8, name: "Cocoa Silk Drape Dress", category: "Dresses", price: 4599, mrp: 5499, fabric: "Silk Blend",
    sizes: ["S", "M", "L", "XL"], colors: ["Cocoa Brown"], image: U("1618354691373-d851c5c3a990"), featured: false, rating: 4.6, reviews: 11,
    description: "A softly draped dress in warm cocoa brown. Understated, luxurious and easy to dress up with gold jewellery." }
];

const getProduct = id => PRODUCTS.find(p => p.id === Number(id));
