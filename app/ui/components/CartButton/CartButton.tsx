'use client'

import { Product } from "@/app/domain/Product";
import { useCartStore } from "@/app/store/cartStore";

interface CartButtonProps {
    product: Product;
}

export default function CartButton({ product }: CartButtonProps) {
    const items = useCartStore((state) => state.items);
    const addItem = useCartStore((state) => state.addItem);
    const removeItem = useCartStore((state) => state.removeItem);

    const existProduct = items.some(({ id }) => product.id === id)

    const handleCartButton = () => {
        if (!existProduct) {
            return addItem(product)
        } else {
            return removeItem(product.id)
        }

    }

    return (
        <button className="bg-secondary text-white p-2 rounded-lg cursor-pointer hover:bg-secondary/90" onClick={handleCartButton}>
            {
                !existProduct ? "Agregar" : "Quitar"
            }
        </button>
    )
}