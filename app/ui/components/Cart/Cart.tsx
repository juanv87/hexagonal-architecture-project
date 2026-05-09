'use client'
import { CartItem } from "@/app/domain/CartItem";
import { useCartStore } from "@/app/store/cartStore";
import Link from "next/link";

export const Cart = () => {
    const { items, total, clearCart, removeItem, setCartOpen, addQuantity, removeQuantity } = useCartStore();

    return (
        <div className="flex flex-col gap-4 fixed right-0 top-0 p-4 z-10 h-full w-96 bg-white shadow-lg">
            {items.length > 0 &&
                items.map((item: CartItem) => (
                    <>
                        {console.log(item)}
                        <div key={item.id} className="flex items-center justify-between gap-4 border-b border-gray-200 py-2">
                            <img src={item.image} width={100} height={100} alt={item.title} className="rounded-lg" />
                            <div className="flex flex-col">
                                <Link href={`/products/${item.id}`}><p className="text-gray-900 font-bold">{item.title} <span className="text-gray-500 text-sm">({item.stock - item.quantity} restante)</span></p></Link>
                                <p className="text-gray-900 ">Precio: {item.price}</p>
                                <div className="flex items-center gap-2">
                                    <button
                                        className={`bg-gray-600 text-white px-2 rounded-lg cursor-pointer hover:bg-gray-500/90 ${item.quantity === item.stock ? 'bg-gray-500 cursor-not-allowed' : 'bg-gray-600 text-white'}`}
                                        onClick={() => addQuantity(item.id)}
                                    >
                                        +
                                    </button>
                                    <p className="text-gray-900 ">{item.quantity}</p>
                                    <button className="bg-gray-600 text-white px-2 rounded-lg cursor-pointer hover:bg-gray-500/90" onClick={() => removeQuantity(item.id)}
                                        disabled={item.quantity === 0}
                                    >-</button>
                                </div>
                            </div>
                            <button className="bg-red-500 text-white p-2 rounded-lg cursor-pointer hover:bg-red-500/90" onClick={() => removeItem(item.id)}>Eliminar</button>
                        </div>
                    </>
                ))
            }
            <p className="text-gray-900 font-bold">Total: ${total.toFixed(2)}</p>
            <p className="text-gray-900 font-bold">Total de productos: {items.length}</p>
            <button className="bg-secondary text-white p-2 rounded-lg cursor-pointer hover:bg-secondary/90" onClick={() => clearCart()}>Limpiar carrito</button>
            <button className="bg-secondary text-white p-2 rounded-lg cursor-pointer hover:bg-secondary/90" onClick={() => setCartOpen(false)}>Cerrar carrito</button>
        </div>
    );
}