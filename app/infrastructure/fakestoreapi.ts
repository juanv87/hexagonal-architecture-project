import { IProductRepository } from "../ports/IProductRepository";

type FakestoreProduct = {
    id: number;
    title: string;
    price: string;
    description: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
};

function formatPrice(price: string) {
    const priceFloat = parseFloat(price);
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(priceFloat);
}

function cleanDescription(description: string) {
    return description.replace(/<[^>]*>/g, '');
}
// Object literal o clase -> Implementación concreta del puerto.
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
            price: formatPrice(product.price),
            description: cleanDescription(product.description),
            image: product.image,
            rating: product.rating,
        }));
    }
}