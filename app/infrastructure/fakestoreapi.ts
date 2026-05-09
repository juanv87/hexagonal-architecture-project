import { cacheLife } from "next/cache";
import { IProductRepository } from "../ports/IProductRepository";

type FakestoreProduct = {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
};

function cleanDescription(description: string) {
    return description.replace(/<[^>]*>/g, '');
}
// Object literal o clase -> Implementación concreta del puerto.
// Estos son los adaptadores, los que se conectan con la API
export const fakestoreAdapter: IProductRepository = {
    async findAll() {
        'use cache';
        cacheLife('hours')

        // Simular latencia
        await new Promise((resolve) => setTimeout(resolve, 3000));

        const response = await fetch('https://fakestoreapi.com/products?limit=10&offset=0&sort=asc');
        if (!response.ok) {
            throw new Error(`Error al obtener productos: ${response.statusText}`);
        }

        const products = await response.json();

        return products.map((product: FakestoreProduct) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            description: cleanDescription(product.description),
            image: product.image,
            rating: product.rating.rate,
            stock: product.rating.count,
        }));
    },
    async findById(id: number) {
        'use cache';
        cacheLife('hours')
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
            throw new Error(`Error al obtener producto: ${response.statusText}`);
        }

        const product = await response.json();

        return {
            id: product.id,
            title: product.title,
            price: product.price,
            description: cleanDescription(product.description),
            image: product.image,
            rating: product.rating.rate,
            stock: product.rating.count,
        };
    },
}