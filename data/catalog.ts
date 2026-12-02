export type CategoryId = "groceries" | "vegetables" | "fruits" | "dairy";

export type Category = {
  id: CategoryId;
  name: string;
  image: number;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  weight: string;
  description: string;
  image: number;
};

const images = {
  groceries: require("../assets/images/catalog/groceries.jpg"),
  vegetables: require("../assets/images/catalog/greens.jpg"),
  fruits: require("../assets/images/catalog/apple.jpg"),
  dairy: require("../assets/images/catalog/dairy.jpg"),
  coffee: require("../assets/images/catalog/coffee.jpg"),
  honey: require("../assets/images/catalog/honey.jpg"),
  oil: require("../assets/images/catalog/oil.jpg"),
  citrus: require("../assets/images/catalog/citrus.jpg"),
  berries: require("../assets/images/catalog/berries.jpg"),
};

export const categories: Category[] = [
  { id: "groceries", name: "Groceries", image: images.groceries },
  { id: "vegetables", name: "Vegetables", image: images.vegetables },
  { id: "fruits", name: "Fruits", image: images.fruits },
  { id: "dairy", name: "Dairy", image: images.dairy },
];

const oakCoffeeDescription =
  "Oak Coffee – A Bold Brew with Earthy Depth Savor the rich, full-bodied character of Oak Coffee, crafted from carefully roasted beans that deliver warm, toasty notes reminiscent of oak-aged perfection. Its smooth, earthy undertones and subtle hint of smokiness create a comforting, sophisticated cup — perfect for slow mornings or thoughtful conversations. Whether enjoyed black to appreciate its complexity, or with milk for a softer profile, Oak Coffee is a timeless choice for those who seek depth in every sip.";

export const products: Product[] = [
  {
    id: "oak-coffee",
    name: "Oak Coffee",
    category: "groceries",
    price: 540,
    weight: "100g",
    description: oakCoffeeDescription,
    image: images.coffee,
  },
  {
    id: "wild-honey",
    name: "Wild Honey",
    category: "groceries",
    price: 320,
    weight: "250g",
    description: "Golden wild honey with a soft floral taste. Use it in tea, toast, or morning oats.",
    image: images.honey,
  },
  {
    id: "olive-oil",
    name: "Olive Oil",
    category: "groceries",
    price: 480,
    weight: "500ml",
    description: "Smooth olive oil for everyday cooking, dressings, and finishing plates.",
    image: images.oil,
  },
  {
    id: "leafy-greens",
    name: "Leafy Greens",
    category: "vegetables",
    price: 60,
    weight: "500g",
    description: "Crisp leafy greens washed and packed for quick salads and stir-fries.",
    image: images.vegetables,
  },
  {
    id: "mixed-veg",
    name: "Garden Mix",
    category: "vegetables",
    price: 90,
    weight: "1kg",
    description: "A mix of seasonal vegetables ready for soups and curries.",
    image: images.vegetables,
  },
  {
    id: "red-apple",
    name: "Red Apple",
    category: "fruits",
    price: 120,
    weight: "1kg",
    description: "Crisp red apples with natural sweetness for snacking or lunch boxes.",
    image: images.fruits,
  },
  {
    id: "citrus-mix",
    name: "Citrus Mix",
    category: "fruits",
    price: 150,
    weight: "1kg",
    description: "Bright citrus fruit for juice, zest, and fresh morning bowls.",
    image: images.citrus,
  },
  {
    id: "berry-box",
    name: "Berry Box",
    category: "fruits",
    price: 280,
    weight: "250g",
    description: "A chilled box of ripe berries for desserts and smoothies.",
    image: images.berries,
  },
  {
    id: "farm-milk",
    name: "Farm Milk",
    category: "dairy",
    price: 70,
    weight: "1L",
    description: "Fresh farm milk for tea, coffee, and everyday cooking.",
    image: images.dairy,
  },
  {
    id: "curd-cup",
    name: "Fresh Curd",
    category: "dairy",
    price: 45,
    weight: "400g",
    description: "Thick set curd with a mild taste, packed for the day.",
    image: images.dairy,
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getCategory(id: string) {
  return categories.find((category) => category.id === id);
}

export function getProductsByCategory(id: string) {
  return products.filter((product) => product.category === id);
}
