export interface Product {
  id: number;
  name: string;
  origin: string;
  category: string;
  roast: string;
  price: number;
  weight: string;
  description: string;
  notes: string[];
  intensity: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    origin: "Ethiopia",
    category: "Single Origin",
    roast: "Light",
    price: 18.50,
    weight: "250g",
    description: "A bright and complex coffee from the birthplace of coffee. Grown at elevations above 1,800 meters in the Yirgacheffe region, this lot offers an extraordinary cup with floral aromatics and a silky body.",
    notes: ["Blueberry", "Jasmine", "Bergamot", "Honey"],
    intensity: 3,
    image: "🫘"
  },
  {
    id: 2,
    name: "Colombian Supremo",
    origin: "Colombia",
    category: "Single Origin",
    roast: "Medium",
    price: 16.00,
    weight: "250g",
    description: "Sourced from small farms in the Huila region, this Supremo grade coffee delivers a perfectly balanced cup. Smooth body with rich caramel sweetness and a clean, satisfying finish.",
    notes: ["Caramel", "Red Apple", "Milk Chocolate", "Walnut"],
    intensity: 4,
    image: "☕"
  },
  {
    id: 3,
    name: "Midnight Reserve Blend",
    origin: "Brazil & Guatemala",
    category: "Blend",
    roast: "Dark",
    price: 15.50,
    weight: "250g",
    description: "Our signature dark roast blend combines the chocolate depth of Brazilian beans with the smoky complexity of Guatemalan Antigua. Bold, full-bodied, and perfect for espresso.",
    notes: ["Dark Chocolate", "Smoky", "Molasses", "Roasted Almond"],
    intensity: 5,
    image: "🌙"
  },
  {
    id: 4,
    name: "Kenyan AA Peaberry",
    origin: "Kenya",
    category: "Single Origin",
    roast: "Medium",
    price: 22.00,
    weight: "200g",
    description: "An exceptional peaberry selection from Kenya's central highlands. These rare single-bean cherries produce an intensely vibrant cup with sparkling acidity and wine-like complexity.",
    notes: ["Blackcurrant", "Grapefruit", "Tomato", "Brown Sugar"],
    intensity: 4,
    image: "🌿"
  },
  {
    id: 5,
    name: "Morning Ritual Blend",
    origin: "Ethiopia & Colombia",
    category: "Blend",
    roast: "Light",
    price: 14.50,
    weight: "250g",
    description: "Crafted for the perfect morning cup, this blend combines the fruity brightness of washed Ethiopian with the sweet balance of Colombian. Smooth, approachable, and endlessly drinkable.",
    notes: ["Peach", "Vanilla", "Toasted Almond", "Citrus"],
    intensity: 3,
    image: "🌅"
  },
  {
    id: 6,
    name: "Sumatra Mandheling",
    origin: "Indonesia",
    category: "Single Origin",
    roast: "Dark",
    price: 17.00,
    weight: "250g",
    description: "Wet-hulled in the traditional Giling Basah method, this Sumatran coffee develops its characteristic earthy depth and syrupy body. A contemplative cup for those who appreciate complexity.",
    notes: ["Cedar", "Dark Cocoa", "Tobacco", "Earth"],
    intensity: 5,
    image: "🍂"
  }
];

export const categories = ["All", "Single Origin", "Blend"];
export const roastLevels = ["All", "Light", "Medium", "Dark"];
