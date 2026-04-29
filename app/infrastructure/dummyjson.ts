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

function formatPrice(price: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function cleanDescription(description: string) {
    return description.replace(/<[^>]*>/g, '');
}

export const dummyJsonAdapter: IProductRepository = {
    async findAll() {
        const response = await fetch('https://dummyjson.com/products');
        if (!response.ok) {
            throw new Error(`Error al obtener productos: ${response.statusText}`);
        }

        const { products } = await response.json();

        return products.map((product: DummyjsonProduct) => ({
            id: product.id,
            title: product.title,
            price: formatPrice(product.price),
            description: cleanDescription(product.description),
            image: product.images[0],
            rating: product.rating,
        }));
    },
}