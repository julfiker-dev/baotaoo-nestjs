/** Seed data for categories → brands → products. Names are the lookup keys, so keep them unique. */

export interface CategorySeed {
  name: string;
  image: string;
  children?: { name: string; image: string }[];
}

export interface BrandSeed {
  name: string;
  logo: string;
}

export interface ProductSeed {
  name: string;
  brand: string;
  categories: string[];
  short_description: string;
  description: string;
  purchase_price: number;
  selling_price: number;
  offer?: number;
  stock: number;
  /** Gallery image URLs; the first one is the cover. */
  images: string[];
}

/** Demo product photo from Unsplash. */
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=800&q=80`;

/** Demo brand logo: a placeholder image with the brand name written on it. */
const logo = (name: string) =>
  `https://placehold.co/300x300/png?text=${encodeURIComponent(name)}`;

export const categories: CategorySeed[] = [
  {
    name: 'Men Shoes',
    image: img('1542291026-7eec264c27ff'),
    children: [
      { name: 'Men Sneakers', image: img('1600185365483-26d7a4cc7519') },
      { name: 'Men Formal Shoes', image: img('1614252235316-8c857d38b5f4') },
      { name: 'Men Sandals', image: img('1603487742131-4160ec999306') },
    ],
  },
  {
    name: 'Women Shoes',
    image: img('1543163521-1bf539c55dd2'),
    children: [
      { name: 'Women Sneakers', image: img('1525966222134-fcfa99b8ae77') },
      { name: 'Women Heels', image: img('1515347619252-60a4bf4fff4f') },
      { name: 'Women Flats', image: img('1612722432474-b971cdcea546') },
    ],
  },
  {
    name: 'Men Clothing',
    image: img('1596755094514-f87e34085b2c'),
    children: [
      { name: 'Men T-Shirts', image: img('1521572163474-6864f9cf17ab') },
      { name: 'Men Shirts', image: img('1602810318383-e386cc2a3ccf') },
      { name: 'Men Jeans', image: img('1542272604-787c3835535d') },
      { name: 'Men Panjabi', image: img('1594633312681-425c7b97ccd1') },
    ],
  },
  {
    name: 'Women Clothing',
    image: img('1595777457583-95e059d581b8'),
    children: [
      { name: 'Women Tops', image: img('1503342217505-b0a15ec3261c') },
      { name: 'Women Dresses', image: img('1572804013309-59a88b7e92f1') },
      { name: 'Women Kurtis', image: img('1610030469983-98e550d6193c') },
    ],
  },
];

export const brands: BrandSeed[] = [
  'Nike',
  'Adidas',
  'Puma',
  'Bata',
  'Apex',
  "Levi's",
  'H&M',
  'Zara',
  'Aarong',
  'Yellow',
].map((name) => ({ name, logo: logo(name) }));

export const products: ProductSeed[] = [
  // ---------- Men Shoes ----------
  {
    name: 'Nike Air Max 270 Men Sneakers',
    brand: 'Nike',
    categories: ['Men Shoes', 'Men Sneakers'],
    short_description: 'Max Air heel unit, breathable mesh upper, all-day comfort.',
    description:
      'Nike Air Max 270 with the tallest Air unit in the heel for soft cushioning, lightweight knit upper and rubber outsole for grip.',
    purchase_price: 11000,
    selling_price: 13500,
    offer: 15,
    stock: 28,
    images: [img('1542291026-7eec264c27ff'), img('1595950653106-6c9ebd614d3a')],
  },
  {
    name: 'Adidas Ultraboost Light Men Running Shoes',
    brand: 'Adidas',
    categories: ['Men Shoes', 'Men Sneakers'],
    short_description: 'Light BOOST midsole, Primeknit upper, Continental rubber outsole.',
    description:
      'Ultraboost Light gives energy return on every step. Primeknit+ upper adapts to your foot and the Continental outsole grips in wet and dry conditions.',
    purchase_price: 14500,
    selling_price: 17500,
    offer: 10,
    stock: 18,
    images: [img('1608231387042-66d1773070a5'), img('1606107557195-0e29a4b5b4aa')],
  },
  {
    name: 'Puma Smash v2 Men Casual Sneakers',
    brand: 'Puma',
    categories: ['Men Shoes', 'Men Sneakers'],
    short_description: 'Classic court style, soft leather upper, SoftFoam+ insole.',
    description: 'Puma Smash v2 is a clean everyday sneaker with a leather upper, padded collar and durable rubber sole.',
    purchase_price: 4800,
    selling_price: 5990,
    stock: 40,
    images: [img('1549298916-b41d501d3772'), img('1600185365483-26d7a4cc7519')],
  },
  {
    name: 'Bata Leather Oxford Men Formal Shoes',
    brand: 'Bata',
    categories: ['Men Shoes', 'Men Formal Shoes'],
    short_description: 'Genuine leather, lace-up Oxford, cushioned insole.',
    description:
      'Classic black Oxford shoe made from genuine leather, perfect for office and formal events. Slip-resistant sole and padded footbed.',
    purchase_price: 3200,
    selling_price: 3999,
    stock: 35,
    images: [img('1614252235316-8c857d38b5f4'), img('1533867617858-e7b97e060509')],
  },
  {
    name: 'Apex Leather Loafer Men Formal Shoes',
    brand: 'Apex',
    categories: ['Men Shoes', 'Men Formal Shoes'],
    short_description: 'Slip-on brown leather loafer, lightweight TPR sole.',
    description: 'Apex loafer with soft leather upper and comfortable lining, easy to wear for office or casual outings.',
    purchase_price: 2900,
    selling_price: 3590,
    offer: 5,
    stock: 30,
    images: [img('1617137968427-85924c800a22'), img('1618932260643-eee4a2f652a6')],
  },
  {
    name: 'Bata Comfit Men Sandals',
    brand: 'Bata',
    categories: ['Men Shoes', 'Men Sandals'],
    short_description: 'Adjustable velcro strap, soft cushioned footbed.',
    description: 'Bata Comfit sandal designed for daily wear with an anatomical footbed and a lightweight, flexible sole.',
    purchase_price: 1300,
    selling_price: 1699,
    stock: 60,
    images: [img('1603487742131-4160ec999306'), img('1562183241-b937e95585b6')],
  },

  // ---------- Women Shoes ----------
  {
    name: 'Nike Court Vision Low Women Sneakers',
    brand: 'Nike',
    categories: ['Women Shoes', 'Women Sneakers'],
    short_description: 'Retro basketball style, leather upper, foam midsole.',
    description: 'Nike Court Vision Low brings 80s court style with a crisp white leather upper and comfortable foam cushioning.',
    purchase_price: 7200,
    selling_price: 8900,
    offer: 10,
    stock: 22,
    images: [img('1525966222134-fcfa99b8ae77'), img('1560769629-975ec94e6a86')],
  },
  {
    name: 'Puma Carina 2.0 Women Sneakers',
    brand: 'Puma',
    categories: ['Women Shoes', 'Women Sneakers'],
    short_description: 'Platform sole, soft leather upper, SoftFoam+ comfort.',
    description: 'Puma Carina 2.0 with a slightly raised platform, perforated toe for airflow and a cushioned sockliner.',
    purchase_price: 5200,
    selling_price: 6490,
    stock: 25,
    images: [img('1460353581641-37baddab0fa2'), img('1491553895911-0055eca6402d')],
  },
  {
    name: 'Apex Block Heel Women Sandals',
    brand: 'Apex',
    categories: ['Women Shoes', 'Women Heels'],
    short_description: '2.5 inch block heel, ankle strap, padded insole.',
    description: 'Elegant block heel sandal from Apex, stable for long wear at parties and weddings.',
    purchase_price: 2100,
    selling_price: 2690,
    offer: 8,
    stock: 32,
    images: [img('1543163521-1bf539c55dd2'), img('1515347619252-60a4bf4fff4f')],
  },
  {
    name: 'Bata Women Ballet Flats',
    brand: 'Bata',
    categories: ['Women Shoes', 'Women Flats'],
    short_description: 'Soft synthetic upper, flexible sole, bow detail.',
    description: 'Comfortable ballet flats for office and everyday use, with a cushioned footbed and non-slip sole.',
    purchase_price: 1100,
    selling_price: 1499,
    stock: 0,
    images: [img('1612722432474-b971cdcea546'), img('1539185441755-769473a23570')],
  },

  // ---------- Men Clothing ----------
  {
    name: 'Adidas Essentials 3-Stripes Men T-Shirt',
    brand: 'Adidas',
    categories: ['Men Clothing', 'Men T-Shirts'],
    short_description: '100% cotton single jersey, regular fit.',
    description: 'Classic Adidas tee with the 3-Stripes on the shoulders, soft cotton fabric for everyday wear.',
    purchase_price: 1800,
    selling_price: 2490,
    stock: 50,
    images: [img('1521572163474-6864f9cf17ab'), img('1583743814966-8936f5b7be1a')],
  },
  {
    name: 'H&M Regular Fit Crew-neck Men T-Shirt',
    brand: 'H&M',
    categories: ['Men Clothing', 'Men T-Shirts'],
    short_description: 'Soft cotton jersey, round neck, regular fit.',
    description: 'Basic crew-neck T-shirt in soft cotton jersey. An easy layering piece for every season.',
    purchase_price: 650,
    selling_price: 990,
    stock: 120,
    images: [img('1576566588028-4147f3842f27'), img('1618354691373-d851c5c3a990')],
  },
  {
    name: 'Zara Oxford Men Shirt',
    brand: 'Zara',
    categories: ['Men Clothing', 'Men Shirts'],
    short_description: 'Cotton Oxford fabric, button-down collar, long sleeves.',
    description: 'Regular fit Oxford shirt with a button-down collar and chest pocket. Works for office and casual looks.',
    purchase_price: 2800,
    selling_price: 3790,
    offer: 12,
    stock: 30,
    images: [img('1596755094514-f87e34085b2c'), img('1602810318383-e386cc2a3ccf')],
  },
  {
    name: 'Yellow Slim Fit Check Men Shirt',
    brand: 'Yellow',
    categories: ['Men Clothing', 'Men Shirts'],
    short_description: 'Slim fit, cotton check fabric, full sleeves.',
    description: 'Yellow slim fit casual shirt in breathable cotton, suitable for the warm Bangladeshi weather.',
    purchase_price: 1500,
    selling_price: 1995,
    stock: 45,
    images: [img('1598032895397-b9472444bf93'), img('1602810318383-e386cc2a3ccf')],
  },
  {
    name: "Levi's 511 Slim Fit Men Jeans",
    brand: "Levi's",
    categories: ['Men Clothing', 'Men Jeans'],
    short_description: 'Slim fit, stretch denim, sits below waist.',
    description: "Levi's 511 is a modern slim jean with room to move, made with stretch denim for all-day comfort.",
    purchase_price: 4200,
    selling_price: 5490,
    offer: 10,
    stock: 35,
    images: [img('1542272604-787c3835535d'), img('1541099649105-f69ad21f3246')],
  },
  {
    name: 'Aarong Cotton Embroidered Men Panjabi',
    brand: 'Aarong',
    categories: ['Men Clothing', 'Men Panjabi'],
    short_description: 'Pure cotton, hand embroidery on collar and placket.',
    description: 'Traditional Aarong panjabi in soft cotton with hand embroidery, ideal for Eid and festive occasions.',
    purchase_price: 2600,
    selling_price: 3450,
    stock: 20,
    images: [img('1594633312681-425c7b97ccd1'), img('1591047139829-d91aecb6caea')],
  },

  // ---------- Women Clothing ----------
  {
    name: 'H&M Ribbed Women Top',
    brand: 'H&M',
    categories: ['Women Clothing', 'Women Tops'],
    short_description: 'Fitted ribbed jersey, round neck, short sleeves.',
    description: 'Fitted top in soft ribbed cotton blend jersey. Easy to style with jeans or skirts.',
    purchase_price: 700,
    selling_price: 1090,
    stock: 70,
    images: [img('1503342217505-b0a15ec3261c'), img('1564257631407-4deb1f99d992')],
  },
  {
    name: 'Zara Floral Midi Women Dress',
    brand: 'Zara',
    categories: ['Women Clothing', 'Women Dresses'],
    short_description: 'Floral print, V-neck, flowy midi length.',
    description: 'Lightweight midi dress with a floral print, V-neckline and tie belt at the waist.',
    purchase_price: 4500,
    selling_price: 5990,
    offer: 15,
    stock: 15,
    images: [img('1595777457583-95e059d581b8'), img('1572804013309-59a88b7e92f1')],
  },
  {
    name: 'Aarong Block Print Cotton Kurti',
    brand: 'Aarong',
    categories: ['Women Clothing', 'Women Kurtis'],
    short_description: 'Hand block printed cotton, 3/4 sleeves.',
    description: 'Comfortable Aarong kurti with traditional hand block print, perfect for daily and office wear.',
    purchase_price: 1700,
    selling_price: 2250,
    stock: 40,
    images: [img('1610030469983-98e550d6193c'), img('1585487000160-6ebcfceb0d03')],
  },
  {
    name: 'Yellow Embroidered Georgette Kurti',
    brand: 'Yellow',
    categories: ['Women Clothing', 'Women Kurtis'],
    short_description: 'Georgette fabric, thread embroidery, with inner lining.',
    description: 'Elegant Yellow kurti in flowy georgette with delicate embroidery, great for parties and festive wear.',
    purchase_price: 2300,
    selling_price: 2990,
    offer: 10,
    stock: 26,
    images: [img('1551107696-a4b0c5a0d9a2'), img('1584917865442-de89df76afd3')],
  },
  {
    name: 'Yellow Everyday Cotton Men Polo T-Shirt',
    brand: 'Yellow',
    categories: ['Men Clothing', 'Men T-Shirts'],
    short_description: 'Breathable pique cotton, classic collar, regular fit.',
    description: 'Comfortable everyday cotton polo T-shirt with ribbed collar and two-button placket, ideal for casual and smart-casual wear.',
    purchase_price: 500,
    selling_price: 800,
    stock: 85,
    images: [img('1586790170083-2f9ceadc732d'), img('1521572163474-6864f9cf17ab')],
  },
  {
    name: 'Apex Casual Slide Men Sandals',
    brand: 'Apex',
    categories: ['Men Shoes', 'Men Sandals'],
    short_description: 'Lightweight EVA sole, contoured footbed, water-friendly.',
    description: 'Easy slip-on slide sandal from Apex with soft strap padding and grippy outsole for daily indoor and outdoor use.',
    purchase_price: 750,
    selling_price: 1090,
    offer: 10,
    stock: 55,
    images: [img('1603487742131-4160ec999306'), img('1562183241-b937e95585b6')],
  },
  {
    name: 'Aarong Cotton Printed Women Top',
    brand: 'Aarong',
    categories: ['Women Clothing', 'Women Tops'],
    short_description: 'Soft handloom cotton, subtle print, relaxed fit.',
    description: 'Lightweight Aarong cotton top designed for warm weather, featuring a neat neckline and comfortable three-quarter sleeves.',
    purchase_price: 950,
    selling_price: 1350,
    stock: 38,
    images: [img('1503342217505-b0a15ec3261c'), img('1564257631407-4deb1f99d992')],
  },
  {
    name: 'Bata Pointed Toe Women Heels',
    brand: 'Bata',
    categories: ['Women Shoes', 'Women Heels'],
    short_description: '2 inch kitten heel, cushioned insole, sleek finish.',
    description: 'Versatile pointed-toe heel from Bata crafted for office wear and evening events with a supportive padded footbed.',
    purchase_price: 1850,
    selling_price: 2490,
    offer: 10,
    stock: 24,
    images: [img('1515347619252-60a4bf4fff4f'), img('1543163521-1bf539c55dd2')],
  },
];
