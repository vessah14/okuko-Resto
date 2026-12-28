/**
 * Source unique de vérité : Okuko
 * Toute information restaurant/menu affichée sur le site provient d’ici.
 * Les champs marqués "à confirmer" doivent être validés avec le restaurant.
 */
export const RESTAURANT = {
  name: "Okuko",
  legalName: "Okuko",
  tagline: "Poulet braisé & cuisine maison",
  description:
    "Fast-food 100 % camerounais à Bonamoussadi. Poulet braisé, accompagnements et plats maison, sur place ou à emporter.",
  phone: "+237672687679",
  phoneDisplay: "+237 672 68 76 79",
  whatsapp: "237672687679",
  whatsappUrl:
    "https://wa.me/237672687679?text=Bonjour%20Okuko%2C%20j%27aimerais%20passer%20une%20commande.",
  email: "Okuko237@gmail.com",
  address: {
    line1: "Bonamoussadi, en face de Men Travel",
    city: "Douala",
    country: "Cameroun",
    full: "Bonamoussadi, en face de Men Travel, Douala, Cameroun",
    landmark: "Face Men Travel",
  },
  geo: {
    query: "Okuko Bonamoussadi face Men Travel Douala Cameroun",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Okuko+Bonamoussadi+Men+Travel+Douala",
    embedUrl:
      "https://www.google.com/maps?q=Okuko+Bonamoussadi+face+Men+Travel+Douala+Cameroun&output=embed",
  },
  socials: {
    facebook: "https://www.facebook.com/okuko237",
    instagram: "https://www.instagram.com/okuko237/",
  },
  hours: {
    label: "Ouvert tous les jours",
    detail: "Horaires exacts à confirmer par téléphone/WhatsApp.",
    status: "a_confirmer" as "a_confirmer" | "confirme",
  },
  serviceModes: [
    { id: "sur_place", label: "Sur place", available: true, note: "" },
    { id: "emporter", label: "À emporter", available: true, note: "" },
    { id: "livraison", label: "Livraison", available: "a_confirmer", note: "Disponibilité et zone à confirmer" },
  ],
  notes: {
    prices: "Prix affichés selon informations publiques/communication visible ; à confirmer par le restaurant.",
    images: "Photos sous licence libre de plats du même type (public/photos). À remplacer par celles d’Okuko.",
    availability: "Disponibilité des plats variable selon le jour.",
  },
};

export type CategoryId = "poulet" | "accompagnements" | "salades" | "maison";

export type MenuItem = {
  id: string;
  name: string;
  category: CategoryId;
  /** null : prix à demander au restaurant */
  price: number | null;
  priceLabel: string;
  currency: "XAF";
  description: string;
  details: string;
  ingredients: string[];
  ingredientsNote: string;
  image: string;
  imageAlt: string;
  available: boolean;
  featured: boolean;
  badge: string;
  note: string;
};

export const CATEGORIES: { id: CategoryId; label: string; description: string }[] = [
  { id: "poulet", label: "Poulet & grill", description: "La signature braise, bien assaisonnée." },
  { id: "accompagnements", label: "Accompagnements", description: "Pour compléter l’assiette." },
  { id: "salades", label: "Salades & formules", description: "Frais, équilibré, généreux." },
  { id: "maison", label: "Plats maison", description: "Les classiques qui font revenir." },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "poulet-braise-quart",
    name: "Quart de poulet braisé",
    category: "poulet",
    price: 2500,
    priceLabel: "2 500 FCFA",
    currency: "XAF",
    description: "Quart de poulet braisé au feu, bien assaisonné, servi chaud.",
    details:
      "Un quart de poulet préparé à la commande, à manger sur place ou à emporter.",
    ingredients: ["Poulet", "Assaisonnement maison (à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/poulet-braise-quart.jpg",
    imageAlt: "Cuisse de poulet braisée et laquée, avec sa sauce pimentée",
    available: true,
    featured: true,
    badge: "",
    note: "",
  },
  {
    id: "poulet-braise-demi",
    name: "Demi poulet braisé",
    category: "poulet",
    price: 5000,
    priceLabel: "5 000 FCFA",
    currency: "XAF",
    description: "Demi poulet braisé, pour les bonnes faims ou à partager.",
    details:
      "La même cuisson que le quart, pour deux ou pour une grosse faim.",
    ingredients: ["Poulet", "Assaisonnement maison (à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/poulet-braise-demi.jpg",
    imageAlt: "Morceaux de poulet braisé aux herbes",
    available: true,
    featured: false,
    badge: "",
    note: "",
  },
  {
    id: "poulet-entier",
    name: "Poulet entier braisé",
    category: "poulet",
    price: null,
    priceLabel: "Sur commande",
    currency: "XAF",
    description: "Poulet entier braisé, idéal pour partager en famille ou entre amis.",
    details:
      "Commandez un poulet entier pour vos repas de groupe. Prix et délai confirmés par WhatsApp selon la commande.",
    ingredients: ["Poulet", "Assaisonnement maison (à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/poulet-entier.jpg",
    imageAlt: "Poulet braisé entier servi sur une assiette avec des oignons",
    available: true,
    featured: false,
    badge: "Sur commande",
    note: "Prix à confirmer",
  },
  {
    id: "plantains-tapes",
    name: "Plantains tapés",
    category: "accompagnements",
    price: 500,
    priceLabel: "500 FCFA",
    currency: "XAF",
    description: "Portion de plantains tapés, croustillants à l’extérieur, fondants à cœur.",
    details:
      "Une portion à prendre avec le poulet braisé, préparée à la minute.",
    ingredients: ["Plantain", "Huile (à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/plantains-tapes.jpg",
    imageAlt: "Quatre plantains tapés dorés dans une assiette",
    available: true,
    featured: true,
    badge: "Accompagnement",
    note: "",
  },
  {
    id: "frites-pommes",
    name: "Frites / pommes",
    category: "accompagnements",
    price: null,
    priceLabel: "Selon disponibilité",
    currency: "XAF",
    description: "Portion de frites ou pommes, selon disponibilité du jour.",
    details:
      "Demandez la disponibilité et le prix au moment de la commande.",
    ingredients: ["Pommes de terre (à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/frites-pommes.jpg",
    imageAlt: "Bol de frites dorées",
    available: true,
    featured: false,
    badge: "",
    note: "Prix à confirmer",
  },
  {
    id: "salade-okuko",
    name: "Salade Okuko",
    category: "salades",
    price: 2500,
    priceLabel: "2 500 FCFA",
    currency: "XAF",
    description: "Une salade fraîche, pour manger plus léger.",
    details:
      "Une salade composée, à prendre seule ou avec un poulet braisé.",
    ingredients: ["Crudités fraîches (composition à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/salade-okuko.jpg",
    imageAlt: "Salade verte composée dans une assiette",
    available: true,
    featured: true,
    badge: "Frais",
    note: "",
  },
  {
    id: "combo-solo",
    name: "Combo Solo",
    category: "salades",
    price: 3000,
    priceLabel: "3 000 FCFA",
    currency: "XAF",
    description: "Un quart de poulet braisé et des plantains tapés.",
    details:
      "Un quart de poulet braisé avec sa portion de plantains tapés.",
    ingredients: ["Poulet braisé", "Plantains tapés"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/combo-solo.jpg",
    imageAlt: "Poulet braisé, plantains frits et crudités dans une assiette",
    available: true,
    featured: true,
    badge: "",
    note: "",
  },
  {
    id: "poulet-dg",
    name: "Poulet DG",
    category: "maison",
    price: null,
    priceLabel: "Sur commande",
    currency: "XAF",
    description: "Le grand classique camerounais, préparé sur commande.",
    details:
      "Le poulet DG se prépare sur commande. Okuko vous donne le prix et le délai.",
    ingredients: ["Poulet", "Plantain", "Légumes (composition à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/poulet-dg.jpg",
    imageAlt: "Poulet DG aux plantains mûrs et légumes",
    available: true,
    featured: false,
    badge: "Plat maison",
    note: "Prix à confirmer",
  },
  {
    id: "poulet-mayo",
    name: "Poulet mayo",
    category: "maison",
    price: null,
    priceLabel: "Sur commande",
    currency: "XAF",
    description: "Poulet à la mayonnaise, une spécialité de la maison.",
    details:
      "Disponible selon le jour. Demandez sur WhatsApp avant de venir.",
    ingredients: ["Poulet", "Mayonnaise", "Épices (à confirmer)"],
    ingredientsNote: "Allergie ? Demandez la composition exacte au restaurant.",
    image: "/photos/poulet-mayo.jpg",
    imageAlt: "Poulet aux oignons et à la mayonnaise",
    available: true,
    featured: false,
    badge: "Spécialité",
    note: "Prix à confirmer",
  },
];

export function getItemById(id: string): MenuItem | null {
  return MENU_ITEMS.find((item) => item.id === id) || null;
}

export function getFeaturedItems() {
  return MENU_ITEMS.filter((item) => item.featured && item.available);
}

export function getItemsByCategory(categoryId: CategoryId | "all") {
  if (categoryId === "all") return MENU_ITEMS.slice();
  return MENU_ITEMS.filter((item) => item.category === categoryId);
}

export function getCategoryLabel(categoryId: CategoryId) {
  return CATEGORIES.find((c) => c.id === categoryId)?.label ?? "La carte";
}

export function getWhatsAppLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${text}`;
}

/** Auteurs des photos de public/photos : leur licence impose de les citer. */
export const PHOTO_CREDITS = [
  { title: "Ayam bakar paha", author: "Raflinoer32", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Ayam_bakar_paha.jpg" },
  { title: "Poulet braisé 25122024", author: "MIA20102", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Poulet_brais%C3%A9_25122024.jpg" },
  { title: "Poulet braisé au Togo", author: "Bamouzou", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Poulet_brais%C3%A9_au_Togo.jpg" },
  { title: "Patacones - Barranquilla", author: "Jdvillalobos", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Patacones_-_Barranquilla.jpg" },
  { title: "Poulet braisé accompagné des bananes", author: "Simple fleur", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Poulet_brais%C3%A9_accompagn%C3%A9_des_bananes.jpg" },
  { title: "941f50-splendid-table-french-fries", author: "Sq2id", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:941f50-splendid-table-french-fries.jpg" },
  { title: "10 minute Recipe for a Healthy Garden Salad", author: "FitTasteTic", license: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:10_minute_Recipe_for_a_Healthy_Garden_Salad.jpg" },
  { title: "Poulet DG", author: "Affirebecca", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Poulet_DG.JPG" },
  { title: "Poulet braisé 2", author: "Jacquitoz", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Poulet_brais%C3%A9_2.JPG" },
  { title: "Barbecue chicken", author: "Jon Sullivan", license: "Domaine public", source: "https://commons.wikimedia.org/wiki/File:Barbecue_chicken.jpg" },
];
