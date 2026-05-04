import type { MenuItem } from "./types";

export const MENU: MenuItem[] = [
  // ===== Starters =====
  {
    slug: "burrata-tomato",
    name: "Burrata & Heirloom Tomato",
    description:
      "Creamy burrata with vine-ripened heirloom tomatoes, fresh basil oil, aged balsamic, and toasted sourdough crostini.",
    price: 14.5,
    category: "starters",
    image: "https://images.unsplash.com/photo-1572448862527-d3c904757de6?w=800&q=80",
    ratingAverage: 4.7,
    ratingCount: 142,
    ingredients: ["Fresh burrata", "Heirloom tomatoes", "Basil oil", "Aged balsamic", "Sourdough"],
  },
  {
    slug: "crispy-calamari",
    name: "Crispy Calamari",
    description:
      "Lightly battered calamari fried to a golden crisp, served with house-made saffron aioli and fresh lemon.",
    price: 12.0,
    category: "starters",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80",
    ratingAverage: 4.5,
    ratingCount: 98,
    ingredients: ["Fresh squid", "Saffron aioli", "Lemon", "Sea salt"],
  },
  {
    slug: "truffle-arancini",
    name: "Truffle Arancini",
    description:
      "Crispy risotto balls stuffed with mozzarella and black truffle, served on a parmesan cream.",
    price: 11.5,
    category: "starters",
    image: "https://images.unsplash.com/photo-1617692855027-33b14f061079?w=800&q=80",
    ratingAverage: 4.6,
    ratingCount: 76,
    ingredients: ["Arborio rice", "Black truffle", "Mozzarella", "Parmesan cream"],
  },

  // ===== Mains =====
  {
    slug: "wagyu-burger",
    name: "Wagyu Beef Burger",
    description:
      "150g wagyu patty, smoked cheddar, caramelized onion jam, baby gem, brioche bun. Served with hand-cut fries.",
    price: 22.0,
    category: "mains",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    ratingAverage: 4.8,
    ratingCount: 312,
    ingredients: ["Wagyu beef", "Smoked cheddar", "Caramelized onion", "Baby gem", "Brioche"],
  },
  {
    slug: "margherita-pizza",
    name: "Wood-Fired Margherita",
    description:
      "Hand-stretched dough topped with San Marzano tomato, fior di latte mozzarella, fresh basil, and extra virgin olive oil.",
    price: 17.5,
    category: "mains",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    ratingAverage: 4.6,
    ratingCount: 521,
    ingredients: ["00 flour", "San Marzano tomato", "Fior di latte", "Basil"],
  },
  {
    slug: "saffron-risotto-prawns",
    name: "Saffron Risotto with Prawns",
    description:
      "Slow-cooked carnaroli rice with saffron threads, topped with pan-seared tiger prawns and a touch of mascarpone.",
    price: 26.0,
    category: "mains",
    image: "https://images.unsplash.com/photo-1633964913849-96bb09cfae9d?w=800&q=80",
    ratingAverage: 4.9,
    ratingCount: 188,
    ingredients: ["Carnaroli rice", "Saffron", "Tiger prawns", "Mascarpone", "White wine"],
  },
  {
    slug: "grilled-sea-bass",
    name: "Grilled Sea Bass",
    description:
      "Whole Mediterranean sea bass char-grilled with lemon, herbs, and olive oil. Served with confit potatoes and grilled asparagus.",
    price: 29.5,
    category: "mains",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80",
    ratingAverage: 4.7,
    ratingCount: 94,
    ingredients: ["Sea bass", "Lemon", "Rosemary", "Confit potatoes", "Asparagus"],
  },

  // ===== Desserts =====
  {
    slug: "tiramisu",
    name: "Classic Tiramisu",
    description:
      "House-made tiramisu with espresso-soaked savoiardi, mascarpone cream, and a generous dusting of cocoa.",
    price: 9.5,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    ratingAverage: 4.8,
    ratingCount: 256,
    ingredients: ["Mascarpone", "Espresso", "Savoiardi", "Cocoa", "Marsala"],
  },
  {
    slug: "chocolate-lava",
    name: "Dark Chocolate Lava Cake",
    description:
      "Warm 70% dark chocolate cake with a molten center, vanilla bean ice cream, and fresh raspberries.",
    price: 10.0,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80",
    ratingAverage: 4.7,
    ratingCount: 174,
    ingredients: ["70% dark chocolate", "Butter", "Vanilla ice cream", "Raspberries"],
  },
  {
    slug: "pistachio-gelato",
    name: "Pistachio Gelato",
    description:
      "Artisanal Sicilian pistachio gelato made daily, finished with crushed pistachios.",
    price: 7.5,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=800&q=80",
    ratingAverage: 4.6,
    ratingCount: 132,
    ingredients: ["Sicilian pistachios", "Whole milk", "Cream"],
  },

  // ===== Drinks =====
  {
    slug: "mint-lemonade",
    name: "Fresh Mint Lemonade",
    description:
      "Hand-pressed lemon juice with fresh mint leaves, a touch of cane sugar, and crushed ice.",
    price: 5.5,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=800&q=80",
    ratingAverage: 4.5,
    ratingCount: 88,
    ingredients: ["Lemon", "Fresh mint", "Cane sugar", "Sparkling water"],
  },
  {
    slug: "cold-brew",
    name: "Cold Brew Coffee",
    description:
      "Single-origin Ethiopian beans, slow-steeped for 18 hours. Smooth, low-acid, and bold.",
    price: 4.5,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=800&q=80",
    ratingAverage: 4.4,
    ratingCount: 67,
    ingredients: ["Ethiopian arabica", "Filtered water"],
  },
];
