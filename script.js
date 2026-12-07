
/* ==========================================
   BREW & FLY CAFE
   Menu, prices, images, search and navigation
========================================== */

const WHATSAPP_NUMBER = "917204720437";

/*
  Menu prices are taken from publicly listed
  online menu data. Confirm with the cafe owner
  before treating them as official prices.
*/

const products = [

  // PASTRIES AND DESSERTS

  {
    name: "Banana Walnut Bread",
    category: "pastries",
    price: 202.50,
    description: "Moist banana bread with crunchy walnuts.",
    image: "photo-1509440159596-0249088772ff",
    icon: "🍞"
  },

  {
    name: "Burnt Basque Cheesecake",
    category: "pastries",
    price: 337.50,
    description: "Creamy cheesecake with a caramelised top.",
    image: "photo-1533134242443-d4fd215305ad",
    icon: "🍰"
  },

  {
    name: "Blueberry Cheesecake",
    category: "pastries",
    price: 243,
    description: "Creamy cheesecake with blueberry flavour.",
    image: "photo-1565958011703-44f9829ba187",
    icon: "🫐"
  },

  {
    name: "Brownie",
    category: "pastries",
    price: 202.50,
    description: "A rich and indulgent chocolate brownie.",
    image: "photo-1606313564200-e75d5e30476c",
    icon: "🍫"
  },

  {
    name: "Chocochip Cookies",
    category: "pastries",
    price: 162,
    description: "Chocolate chip cookies, one piece.",
    image: "photo-1499636136210-6f4ee915583e",
    icon: "🍪"
  },

  {
    name: "Cinnamon Cake",
    category: "pastries",
    price: 121.50,
    description: "Soft cake with warm cinnamon flavour.",
    image: "photo-1578985545062-69928b1d9587",
    icon: "🍰"
  },

  {
    name: "French Eclairs",
    category: "pastries",
    price: 202.50,
    description: "Classic French-style pastry.",
    image: "photo-1551024506-0bccd828d307",
    icon: "🥐"
  },

  {
    name: "London Salted Caramel Cake",
    category: "pastries",
    price: 256.50,
    description: "A sweet and salty caramel dessert.",
    image: "photo-1578985545062-69928b1d9587",
    icon: "🍮"
  },

  {
    name: "Lotus Biscoff Cheesecake",
    category: "pastries",
    price: 270,
    description: "Cheesecake with a Biscoff-inspired flavour.",
    image: "photo-1533134242443-d4fd215305ad",
    icon: "🍰"
  },

  {
    name: "Lotus Brulee Toast",
    category: "pastries",
    price: 337.50,
    description: "Rich toast with a decadent dessert finish.",
    image: "photo-1484723091739-30a097e8f929",
    icon: "🍞"
  },

  {
    name: "Oreo Cheesecake",
    category: "pastries",
    price: 243,
    description: "Creamy cheesecake with Oreo flavour.",
    image: "photo-1565958011703-44f9829ba187",
    icon: "🍪"
  },

  {
    name: "Pistachio Praline Choux Pastry",
    category: "pastries",
    price: 202.50,
    description: "Delicate choux pastry with pistachio praline.",
    image: "photo-1551024506-0bccd828d307",
    icon: "🥮"
  },

  {
    name: "Scoopable Cookie Dough",
    category: "pastries",
    price: 371.25,
    description: "A rich cookie dough dessert.",
    image: "photo-1499636136210-6f4ee915583e",
    icon: "🍪"
  },

  {
    name: "Strawberry Choux Pastry",
    category: "pastries",
    price: 202.50,
    description: "Choux pastry with strawberry flavour.",
    image: "photo-1551024506-0bccd828d307",
    icon: "🍓"
  },

  {
    name: "Tres Leches",
    category: "pastries",
    price: 202.50,
    description: "Soft sponge cake soaked in three milks.",
    image: "photo-1578985545062-69928b1d9587",
    icon: "🍰"
  },

  // SAVOURIES

  {
    name: "Beef Sandwich",
    category: "savouries",
    price: 243,
    description: "A hearty sandwich with cooked beef.",
    image: "photo-1528735602780-2552fd46c7af",
    icon: "🥪"
  },

  {
    name: "Chicken Sandwich",
    category: "savouries",
    price: 216,
    description: "A satisfying chicken sandwich.",
    image: "photo-1553909489-cd47e0ef937f",
    icon: "🥪"
  },

  {
    name: "Korean Cheese Bun",
    category: "savouries",
    price: 256.50,
    description: "Soft bread filled with creamy cheese.",
    image: "photo-1509440159596-0249088772ff",
    icon: "🥯"
  },

  {
    name: "Tandoori Chicken Wrap",
    category: "savouries",
    price: 243,
    description: "Tandoori chicken with fresh vegetables and dressing.",
    image: "photo-1626700051175-6818013e1d4f",
    icon: "🌯"
  },

  // CLOUD FOAMS

  {
    name: "Coconut Matcha Cloud",
    category: "drinks",
    price: 270,
    description: "A creamy coconut and matcha combination.",
    image: "photo-1517701604599-bb29b565090c",
    icon: "🍵"
  },

  {
    name: "Espresso Coconut Cloud",
    category: "drinks",
    price: 270,
    description: "Espresso paired with coconut flavours.",
    image: "photo-1509042239860-f550ce710b93",
    icon: "☕"
  },

  {
    name: "Peach Coconut Cloud",
    category: "drinks",
    price: 236.25,
    description: "A refreshing peach and coconut drink.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍑"
  },

  // HOT AND COLD COFFEES

  {
    name: "Cafe Moccha Iced",
    category: "coffee",
    price: 229.50,
    description: "Cold coffee with rich chocolate flavours.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "☕"
  },

  {
    name: "Coconut Cold Brew",
    category: "coffee",
    price: 202.50,
    description: "Cold brew with coconut flavour.",
    image: "photo-1517701604599-bb29b565090c",
    icon: "🥥"
  },

  {
    name: "Cold Brew",
    category: "coffee",
    price: 189,
    description: "Slow-steeped coffee, served chilled.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "☕"
  },

  {
    name: "Cold Brew Tonic",
    category: "coffee",
    price: 216,
    description: "Cold brew topped with tonic water.",
    image: "photo-1517701604599-bb29b565090c",
    icon: "🧊"
  },

  {
    name: "Cold Cappuccino",
    category: "coffee",
    price: 216,
    description: "A chilled cappuccino-style coffee.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "☕"
  },

  {
    name: "Cold Chocolate",
    category: "coffee",
    price: 209.25,
    description: "A rich and refreshing chocolate drink.",
    image: "photo-1572490122747-3968b75cc699",
    icon: "🍫"
  },

  {
    name: "Iced Americano",
    category: "coffee",
    price: 182.25,
    description: "Espresso with chilled water and ice.",
    image: "photo-1517701604599-bb29b565090c",
    icon: "☕"
  },

  {
    name: "Iced Coconut Americano",
    category: "coffee",
    price: 222.75,
    description: "Chilled espresso with coconut water.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "🥥"
  },

  {
    name: "Iced Espresso",
    category: "coffee",
    price: 148.50,
    description: "A chilled, concentrated espresso.",
    image: "photo-1509042239860-f550ce710b93",
    icon: "☕"
  },

  {
    name: "Iced Honey Americano",
    category: "coffee",
    price: 236.25,
    description: "Americano naturally sweetened with honey.",
    image: "photo-1517701604599-bb29b565090c",
    icon: "🍯"
  },

  {
    name: "Iced Matcha Mango",
    category: "coffee",
    price: 324,
    description: "Matcha blended with mango and milk.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🥭"
  },

  {
    name: "Iced South Indian Filter Coffee",
    category: "coffee",
    price: 202.50,
    description: "Traditional filter coffee served chilled.",
    image: "photo-1509042239860-f550ce710b93",
    icon: "☕"
  },

  {
    name: "Orange Cold Brew",
    category: "coffee",
    price: 202.50,
    description: "Cold brew with a citrusy orange twist.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍊"
  },

  // MILKSHAKES

  {
    name: "Banana Peanut Butter Shake",
    category: "drinks",
    price: 270,
    description: "Banana blended with peanut butter.",
    image: "photo-1572490122747-3968b75cc699",
    icon: "🍌"
  },

  {
    name: "Coconut Milkshake",
    category: "drinks",
    price: 236.25,
    description: "A creamy coconut milkshake.",
    image: "photo-1572490122747-3968b75cc699",
    icon: "🥥"
  },

  {
    name: "Mango Milkshake",
    category: "drinks",
    price: 236.25,
    description: "A smooth and fruity mango shake.",
    image: "photo-1572490122747-3968b75cc699",
    icon: "🥭"
  },

  {
    name: "Strawberry Milkshake",
    category: "drinks",
    price: 236.25,
    description: "A creamy strawberry-flavoured shake.",
    image: "photo-1572490122747-3968b75cc699",
    icon: "🍓"
  },

  // FRAPPUCCINOS

  {
    name: "Biscoff Frappuccino",
    category: "drinks",
    price: 337.50,
    description: "Blended iced coffee with milk and Biscoff.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "☕"
  },

  {
    name: "Classic Frappuccino",
    category: "drinks",
    price: 243,
    description: "Blended coffee with milk and ice.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "☕"
  },

  {
    name: "Mocha Frappuccino",
    category: "drinks",
    price: 256.50,
    description: "Blended coffee with chocolate and milk.",
    image: "photo-1461023058943-07fcbe16d735",
    icon: "🍫"
  },

  // ICED TEAS

  {
    name: "Black Tea Lemonade",
    category: "drinks",
    price: 202.50,
    description: "Black tea with a refreshing lemonade twist.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍋"
  },

  {
    name: "Cold Brew Lemonade",
    category: "drinks",
    price: 216,
    description: "Cold brew mixed with fresh lemonade.",
    image: "photo-1517701604599-bb29b565090c",
    icon: "🍋"
  },

  {
    name: "Matcha Lemonade",
    category: "drinks",
    price: 324,
    description: "A refreshing combination of matcha and lemon.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍵"
  },

  {
    name: "Peach Iced Tea",
    category: "drinks",
    price: 236.25,
    description: "Chilled tea with peach flavour.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍑"
  },

  // MOJITOS

  {
    name: "Blueberry Mojito",
    category: "drinks",
    price: 236.25,
    description: "A refreshing blueberry mocktail.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🫐"
  },

  {
    name: "Green Apple Mojito",
    category: "drinks",
    price: 236.25,
    description: "A crisp green apple mojito.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍏"
  },

  {
    name: "Passion Fruit Mojito",
    category: "drinks",
    price: 202.50,
    description: "A tropical passion fruit mocktail.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍹"
  },

  {
    name: "Peach Mojito",
    category: "drinks",
    price: 236.25,
    description: "A fruity peach-flavoured mocktail.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍑"
  },

  {
    name: "Pineapple Mojito",
    category: "drinks",
    price: 202.50,
    description: "A refreshing tropical pineapple drink.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍍"
  },

  {
    name: "Strawberry Mojito",
    category: "drinks",
    price: 236.25,
    description: "A fruity strawberry mojito.",
    image: "photo-1513558161293-cdaf765edfd4",
    icon: "🍓"
  },

  // BURGERS AND MORE

  {
    name: "BBQ Hamburger Buff Burger",
    category: "burgers",
    price: 472.50,
    description: "Beef burger with smoky BBQ sauce and cheese.",
    image: "photo-1568901346375-23c9450c58cd",
    icon: "🍔"
  },

  {
    name: "Nashville Chicken Burger",
    category: "burgers",
    price: 472.50,
    description: "Spicy chicken burger with Nashville sauce.",
    image: "photo-1568901346375-23c9450c58cd",
    icon: "🍔"
  },

  {
    name: "OG Smash Buff Burger",
    category: "burgers",
    price: 540,
    description: "Smash-style beef burger with cheese and sauce.",
    image: "photo-1559847844-5315695dadae",
    icon: "🍔"
  },

  {
    name: "Oklahoma Buff Burger",
    category: "burgers",
    price: 533.25,
    description: "Beef burger with onions, cheese and signature sauce.",
    image: "photo-1568901346375-23c9450c58cd",
    icon: "🍔"
  },

  {
    name: "Osaka Chicken Katsu",
    category: "burgers",
    price: 378,
    description: "Japanese-inspired chicken katsu sandwich.",
    image: "photo-1528735602780-2552fd46c7af",
    icon: "🥪"
  },

  {
    name: "Nashville Chicken Strips",
    category: "burgers",
    price: 391.50,
    description: "Spicy fried chicken strips with Nashville seasoning.",
    image: "photo-1562967914-608f82629710",
    icon: "🍗"
  },

  {
    name: "BBQ Loaded Fries",
    category: "burgers",
    price: 445.50,
    description: "Loaded fries with beef, BBQ sauce and cheese.",
    image: "photo-1573080496219-bb080dd4f877",
    icon: "🍟"
  },

  {
    name: "House Fries",
    category: "burgers",
    price: 297,
    description: "Classic cafe-style fries.",
    image: "photo-1573080496219-bb080dd4f877",
    icon: "🍟"
  }

];


/* ==========================================
   IMAGE GENERATION AND FALLBACK
========================================== */

function getImageUrl(photoId) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=750&q=80`;
}

function activateImageFallback(img) {

  const wrapper = img.closest('.image-frame, .menu-image, .intro-image, .gallery-grid figure, .visit-image');

  if (wrapper) {
    wrapper.classList.add('image-fallback');
  }

  img.remove();
}

function setupImage(img) {

  img.loading = 'lazy';
  img.decoding = 'async';

  img.addEventListener('error', () => {
    activateImageFallback(img);
  }, { once: true });

}


/* ==========================================
   MENU DISPLAY
========================================== */

const menuGrid = document.getElementById('menuGrid');
const resultCount = document.getElementById('resultCount');
const noResults = document.getElementById('noResults');

function formatPrice(price) {

  return '₹' + Number(price).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });

}

function createProductCard(product, index) {

  const card = document.createElement('article');

  card.className = 'menu-card';
  card.dataset.category = product.category;
  card.dataset.name = product.name.toLowerCase();

  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'menu-image';

  const image = document.createElement('img');

  image.src = getImageUrl(product.image);
  image.alt = product.name;
  image.loading = 'lazy';

  setupImage(image);

  const number = document.createElement('span');
  number.className = 'menu-number';
  number.textContent = String(index + 1).padStart(2, '0');

  const placeholder = document.createElement('div');
  placeholder.className = 'image-placeholder';
  placeholder.textContent = product.icon;

  imageWrapper.append(image, placeholder, number);

  const info = document.createElement('div');
  info.className = 'menu-card-info';

  const textWrapper = document.createElement('div');

  const category = document.createElement('p');
  category.className = 'card-category';
  category.textContent = product.category.toUpperCase();

  const title = document.createElement('h3');
  title.textContent = product.name;

  textWrapper.append(category, title);

  const arrow = document.createElement('span');
  arrow.className = 'card-arrow';
  arrow.textContent = '↗';

  info.append(textWrapper, arrow);

  const description = document.createElement('p');
  description.className = 'menu-description';
  description.textContent = product.description;

  const priceRow = document.createElement('div');
  priceRow.className = 'menu-price-row';

  const price = document.createElement('span');
  price.className = 'menu-price';
  price.textContent = formatPrice(product.price);

  const enquiry = document.createElement('a');
  enquiry.className = 'menu-enquire';
  enquiry.textContent = 'ENQUIRE ↗';

  const message = `Hi Brew & Fly Cafe! I would like to enquire about ${product.name}. The listed price is ${formatPrice(product.price)}. Please confirm availability and current price.`;

  enquiry.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  enquiry.target = '_blank';
  enquiry.rel = 'noopener';

  priceRow.append(price, enquiry);

  card.append(imageWrapper, info, description, priceRow);

  return card;
}

function renderProducts(list) {

  menuGrid.innerHTML = '';

  list.forEach((product, index) => {
    menuGrid.appendChild(createProductCard(product, index));
  });

  resultCount.textContent = `${list.length} PRODUCTS`;
  noResults.hidden = list.length !== 0;

}


/* ==========================================
   FILTER AND SEARCH
========================================== */

let activeFilter = 'all';

const filterButtons = document.querySelectorAll('.filter-button');
const menuSearch = document.getElementById('menuSearch');

function filterMenu() {

  const searchTerm = menuSearch.value.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {

    const matchesCategory =
      activeFilter === 'all' ||
      product.category === activeFilter;

    const searchableText =
      `${product.name} ${product.description} ${product.category}`.toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;

  });

  renderProducts(filteredProducts);

}

filterButtons.forEach((button) => {

  button.addEventListener('click', () => {

    filterButtons.forEach((item) => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    activeFilter = button.dataset.filter;

    filterMenu();

  });

});

menuSearch.addEventListener('input', filterMenu);


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {

  const isOpen =
    menuToggle.getAttribute('aria-expanded') === 'true';

  menuToggle.setAttribute('aria-expanded', String(!isOpen));

  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Open navigation' : 'Close navigation'
  );

  mainNav.classList.toggle('open', !isOpen);

});

mainNav.querySelectorAll('a').forEach((link) => {

  link.addEventListener('click', () => {

    mainNav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');

  });

});


/* ==========================================
   OTHER WEBSITE IMAGES
========================================== */

document.querySelectorAll('img').forEach((img) => {

  if (!img.closest('.menu-image')) {
    setupImage(img);
  }

});


/* ==========================================
   FOOTER YEAR
========================================== */

document.getElementById('year').textContent =
  new Date().getFullYear();


/* ==========================================
   INITIAL MENU
========================================== */

renderProducts(products);
