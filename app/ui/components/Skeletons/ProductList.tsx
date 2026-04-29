import { ProductCardSkeleton } from "./ProductCard";

export const ProductListSkeleton = () => {
    return (
        <ul className="container grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 12 }).map((_, index) => (
                <li className="@container" key={index}>
                    <ProductCardSkeleton />
                </li>
            ))}
        </ul>
    );
};