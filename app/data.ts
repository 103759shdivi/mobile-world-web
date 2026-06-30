export interface Phone {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  specs?: {
    ram?: string;
    storage?: string;
  };
}

export const phones: Phone[] = [
  {
    id: 1,
    name: "iPhone 15",
    category: "iPhone",
    price: 350000,
    image: "/iPhone15.webp",
    specs: { ram: "6GB", storage: "128GB" },
  },
  {
    id: 2,
    name: "Samsung S24",
    category: "Android",
    price: 280000,
    image: "/s24.webp",
    specs: { ram: "8GB", storage: "256GB" },
  },
  {
    id: 3,
    name: "iPhone 14",
    category: "iPhone",
    price: 250000,
    image: "/iphone14.webp",
    specs: { ram: "6GB", storage: "128GB" },
  },
  {
    id: 4,
    name: "Google Pixel 8",
    category: "Android",
    price: 220000,
    image: "/pixel8.webp",
    specs: { ram: "8GB", storage: "128GB" },
  },
  {
    id: 5,
    name: "Samsung Galaxy A54",
    category: "Android",
    price: 195000,
    image: "/phone1.webp",
    specs: { ram: "8GB", storage: "128GB" },
  },
  {
    id: 6,
    name: "iPhone 13 Silicone Case",
    category: "Back Cover",
    price: 4500,
    image: "/back-cover.svg",
  },
  {
    id: 7,
    name: "Wireless Headset",
    category: "Headset",
    price: 12000,
    image: "/headset.svg",
  },
  {
    id: 8,
    name: "10000mAh Power Bank",
    category: "Power Bank",
    price: 8500,
    image: "/power-bank.svg",
  },
  {
    id: 9,
    name: "20W Fast Charger",
    category: "Charger",
    price: 3200,
    image: "/charger.svg",
  },
  {
    id: 10,
    name: "Clear Back Cover for iPhone 15",
    category: "Back Cover",
    price: 3900,
    image: "/back-cover.svg",
  },
];