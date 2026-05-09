import { cacheLife } from "next/cache";
import { IProductRepository } from "../ports/IProductRepository";

type DummyjsonProduct = {
    id: number;
    title: string;
    price: number;
    description: string;
    images: string[];
    rating: number;
    stock: number;
    category: string;
};

function cleanDescription(description: string) {
    return description.replace(/<[^>]*>/g, '');
}

// Estos son los adaptadores, los que se conectan con la API
export const dummyJsonAdapter: IProductRepository = {
    async findAll() {
        'use cache';
        cacheLife('hours')
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
            throw new Error(`Error al obtener productos: ${response.statusText}`);
        }

        const { products } = await response.json();

        return products.map((product: DummyjsonProduct) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            description: cleanDescription(product.description),
            image: product.images[0],
            rating: product.rating,
            stock: product.stock,
        }));
    },
    async findById(id: number) {
        'use cache';
        cacheLife('hours')
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
            throw new Error(`Error al obtener producto: ${response.statusText}`);
        }

        const product = await response.json();

        return {
            id: product.id,
            title: product.title,
            price: product.price,
            description: cleanDescription(product.description),
            image: product.images[0],
            rating: product.rating,
            stock: product.stock,
        };
    },
}