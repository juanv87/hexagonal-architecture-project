/*
1. Definir un type interno que represente exactamente lo que devuelve fakestoreapi (podés llamarlo FakestoreProduct). 
2. Escribir una función que haga el fetch a fakestoreapi directamente (no a localhost) y transforme cada FakestoreProduct 
al Product de tu dominio usando .map().
*/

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

// Implementación concreta del puerto
export const fakestoreAdapter: IProductRepository = {
    async findAll() {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
            throw new Error(`Error al obtener productos: ${response.statusText}`);
        }

        const products = await response.json();

        return products.map((product: FakestoreProduct) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            description: product.description,
            image: product.image,
            rating: product.rating,
        }));
    }
}