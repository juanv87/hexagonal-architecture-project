import type { Product } from "./Product";

export interface CartItem extends Pick<Product, "id" | "title" | "image" | "price" | "stock"> {
    quantity: number
}