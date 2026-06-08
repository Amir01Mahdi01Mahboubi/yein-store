import type { Dict } from "@/lib/i18n/dictionary"

export type Product = {
  id: string
  name: { ko: string; en: string }
  price: number
  oldPrice?: number
  image: string
  rating: number
  reviews: number
  categoryKey: keyof Dict
  badge?: "new" | "sale" | "best"
}

export const products: Product[] = [
  {
    id: "earbuds",
    name: { ko: "예인 프로 무선 이어버드", en: "Yein Pro Wireless Earbuds" },
    price: 189,
    oldPrice: 229,
    image: "/products/earbuds.png",
    rating: 4.9,
    reviews: 1284,
    categoryKey: "cat.electronics",
    badge: "best",
  },
  {
    id: "watch",
    name: { ko: "예인 스마트워치 시리즈 5", en: "Yein Smartwatch Series 5" },
    price: 329,
    image: "/products/watch.png",
    rating: 4.8,
    reviews: 942,
    categoryKey: "cat.electronics",
    badge: "new",
  },
  {
    id: "speaker",
    name: { ko: "예인 포터블 스피커", en: "Yein Portable Speaker" },
    price: 149,
    oldPrice: 179,
    image: "/products/speaker.png",
    rating: 4.7,
    reviews: 671,
    categoryKey: "cat.electronics",
    badge: "sale",
  },
  {
    id: "backpack",
    name: { ko: "어반 테크 백팩", en: "Urban Tech Backpack" },
    price: 119,
    image: "/products/backpack.png",
    rating: 4.8,
    reviews: 503,
    categoryKey: "cat.fashion",
    badge: "new",
  },
  {
    id: "keyboard",
    name: { ko: "예인 기계식 키보드", en: "Yein Mechanical Keyboard" },
    price: 159,
    oldPrice: 199,
    image: "/products/keyboard.png",
    rating: 4.9,
    reviews: 814,
    categoryKey: "cat.gaming",
    badge: "sale",
  },
  {
    id: "lamp",
    name: { ko: "미니멀 데스크 램프", en: "Minimal Desk Lamp" },
    price: 89,
    image: "/products/lamp.png",
    rating: 4.6,
    reviews: 327,
    categoryKey: "cat.home",
    badge: "best",
  },
]
