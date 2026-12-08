# Namma Boutique - Luxury Frontend (HTML + CSS + JavaScript)

Frontend mattum. Backend / database illa. Cart, wishlist browser-oda localStorage-la save aagum.
Checkout: cart-la irundhu WhatsApp-la order anuppum.

## Folder structure
```
boutique-frontend/
├── index.html        Home (hero, categories, featured, story, offer, reviews, contact)
├── shop.html         Ellaa products (filter, search, sort)
├── product.html      Product detail (?id=1)
├── cart.html         Cart + WhatsApp checkout
├── wishlist.html     Saved products
├── our-story.html    Brand story
├── netlify.toml      Netlify settings
├── css/style.css     Ellaa design
├── js/config.js      <-- CLIENT DETAILS (peyar, phone, address, map, social, hero image)
├── js/products.js    <-- PRODUCTS + CATEGORIES (sample data)
├── js/app.js         Header, footer, cart, wishlist, search (shared)
├── js/home.js, shop.js, product.js, cart.js, wishlist.js, story.js
└── images/           Own photos vachukkanum na inga podunga
```

## Local-la paaka
`index.html` double-click pannunga. Illa VS Code-la Live Server use pannunga.

## Netlify-la deploy (easy)
1. https://app.netlify.com/drop open pannunga (login pannunga).
2. `boutique-frontend` folder-ah mouse-la izhuthu andha page-la podunga.
3. Udane live URL kidaikkum. Site name Netlify > Site settings-la maathikkalaam.

GitHub vazhi: repo-la code upload -> Netlify -> Add new site -> Import from Git ->
Build command: khaali, Publish directory: `.` (netlify.toml already set).

## Maatha vendiyadhu
- Client details: `js/config.js`
- Products add/edit: `js/products.js` (oru block copy panni `id` maathunga)
- Images: Unsplash URL illa own photo (`images/` folder-la vachi `images/saree1.jpg` nu podunga)
- Colours: `css/style.css` mela `:root` kulla
- Testimonials: `index.html`-la `quotes` section (ippo sample text)


## Updated visual theme
This version uses a blush pink and rose gold palette, Playfair Display / Cormorant Garamond / DM Sans typography, and product-focused image URLs intended to avoid faces and visible people. Existing frontend pages and JavaScript cart/wishlist/search behavior are preserved.
