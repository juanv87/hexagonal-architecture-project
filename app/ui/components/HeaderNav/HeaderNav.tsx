'use client'

import { useCartStore } from "@/app/store/cartStore"
import { IconCart } from "../../Icons/IconCart"
import { Cart } from "../Cart/Cart"
import { SearchBar } from "../SearchBar/SearchBar"

export const HeaderNav = () => {
    const { cartOpen, setCartOpen, items } = useCartStore();
    return (
        <nav className="flex justify-between">
            <ul className="flex items-center gap-4">
                <li>
                    <a href="#">Productos</a>
                </li>
                <li>
                    <a href="#">Contacto</a>
                </li>
            </ul>
            <SearchBar />
            <div className="flex items-center gap-2 cursor-pointer relative" onClick={() => setCartOpen(!cartOpen)}>
                <IconCart />
                {items.length > 0 &&
                    <div className="bg-red-500 w-4 h-4 rounded-full flex items-center justify-center text-white text-xs absolute top-0 -right-2">
                        {items.length}
                    </div>}
            </div>
            {cartOpen && <Cart />}
        </nav>
    )
}