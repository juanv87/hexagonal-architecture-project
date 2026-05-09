import { create } from 'zustand';
import { Product } from '../domain/Product';
import { CartItem } from '../domain/CartItem';
import { persist } from 'zustand/middleware';

type CartStore = {
    items: CartItem[];
    total: number;
    addItem: (product: Product) => void;
    removeItem: (id: number) => void;
    clearCart: () => void;
    cartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    addQuantity: (id: number) => void;
    removeQuantity: (id: number) => void;
}

// Paso 1: se crea un hook que usa create.
// Este hook retorna un objeto con el estado y las acciones.
// set: es una función que permite actualizar el estado de manera inmutable.
// persist: es una función middleware que permite persistir el estado en localStorage.

export const useCartStore = create<CartStore>()(
    persist((set) => ({
        // Estado inicial: es la información que se va a almacenar en la tienda.
        items: [], // Array de items en el carrito
        total: 0, // Total del carrito

        // Acciones: son las funciones que permiten modificar el estado.
        addItem: (product: Product) => set((state: CartStore) => {
            const existing: CartItem | undefined = state.items.find((item: CartItem) => item.id === product.id);
            if (existing) {
                return {
                    items: state.items.map((item: CartItem) =>
                        item.id === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ) as CartItem[],
                    total: state.total + product.price
                };
            }
            return {
                items: [...state.items, { id: product.id, title: product.title, image: product.image, price: product.price, quantity: 1, stock: product.stock }] as CartItem[],
                total: state.total + product.price
            };
        }),

        addQuantity: (id: number) => set((state: CartStore) => {
            const item: CartItem | undefined = state.items.find((i: CartItem) => i.id === id);
            //Si no existe el item, no se puede aumentar la cantidad
            if (!item) return state;
            //Si la cantidad es menor al stock, no se puede aumentar la cantidad
            if (item.quantity < item.stock) {
                return {
                    items: state.items.map((i: CartItem) => i.id === id ? { ...i, quantity: i.quantity + 1 } : i) as CartItem[],
                    total: state.total + item.price
                };
            }
            return state;
        }),

        removeQuantity: (id: number) => set((state: CartStore) => {
            const item: CartItem | undefined = state.items.find((i: CartItem) => i.id === id);
            if (!item) return state;
            return {
                items: state.items.map((i: CartItem) => i.id === id ? { ...i, quantity: i.quantity - 1 } : i) as CartItem[],
                total: state.total - item.price
            };
        }),

        // Remove item of the cart
        removeItem: (id: number) => set((state: CartStore) => {
            const item: CartItem | undefined = state.items.find((i: CartItem) => i.id === id);
            if (!item) return state;
            return {
                items: state.items.filter((i: CartItem) => i.id !== id) as CartItem[],
                total: state.total - item.price
            };
        }),

        clearCart: () => {
            set(() => ({
                items: [],
                total: 0,
            }))
        },

        cartOpen: false,
        setCartOpen: (open: boolean) => set(() => ({ cartOpen: open })),
    }),
        { name: 'cart' }
    )
)