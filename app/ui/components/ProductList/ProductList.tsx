import { Product } from "@/app/domain/Product";
import { ProductCard } from "../ProductCard/ProductCard";
import { getProducts } from "@/app/lib/products";
import { IProductRepository } from "@/app/ports/IProductRepository";

export const ProductList = async ({ adapter }: { adapter: IProductRepository }) => {
    const products = await getProducts(adapter);
    return (
        <ul className="container grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product: Product) => (
                <li className="@container" key={product.id}>
                    <ProductCard product={product} />
                </li>
            ))}
        </ul>
    );
};