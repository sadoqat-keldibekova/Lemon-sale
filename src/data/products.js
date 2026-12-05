export const products = [
  {
    id: "lemons",
    name: "Saralangan limon",
    detail: "Yashikda 5 kg",
    price: 120000,
    description: "Bog‘imizda yetilgan, saralangan xushbo‘y limonlar.",
    label: "Bog‘dan yangi",
    icon: "🍋",
  },
  {
    id: "lemonade",
    name: "Tabiiy limonad sharbati",
    detail: "1 litr",
    price: 25000,
    description: "Yangi siqilgan limon sharbati, suv va ozgina asal.",
    label: "Eng tetiklantiruvchi",
    icon: "🍹",
  },
  {
    id: "jam",
    name: "Aromatik limon murabbosi",
    detail: "500 gr",
    price: 45000,
    description: "An’anaviy retsept bo‘yicha, sekin pishirilgan uy murabbosi.",
    label: "Uy retsepti",
    icon: "🍯",
  },
  {
    id: "chips",
    name: "Quritilgan limon chips",
    detail: "200 gr",
    price: 30000,
    description: "Choy va desertlar uchun tabiiy usulda quritilgan limon.",
    label: "Tabiiy gazak",
    icon: "🍋",
  },
];

export const formatPrice = (price) =>
  `${new Intl.NumberFormat("uz-UZ").format(price)} so‘m`;
