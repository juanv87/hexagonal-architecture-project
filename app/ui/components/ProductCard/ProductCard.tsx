import { Product } from "@/app/domain/Product"
import Link from "next/link";
import CartButton from "../CartButton/CartButton";

export const ProductCard = ({ product }: { product: Product }) => {
    const { image, price, rating, title, id } = product;

    // TODO: estos campos vendrían del dominio cuando el modelo lo soporte
    const originalPrice = Math.round(price * 1.25);
    const discount = Math.round((1 - price / originalPrice) * 100);

    return (
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm @md:flex">
            <div className="relative bg-blue-50 p-6">
                <Link href={`/products/${id}`}>
                    <img
                        className="w-full h-44 object-contain"
                        src={image}
                        alt={title}
                        width={200}
                        height={200}
                    />
                </Link>
                {/*<span className="absolute top-3 right-3 bg-indigo-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                    Available
                </span>*/}
            </div>

            <CartButton product={product} />

            <div className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <Link href={`/products/${id}`}>
                        <h3 className="font-bold text-gray-900 text-sm leading-tight line-clamp-2">
                            {title}
                        </h3>
                    </Link>
                    <div className="flex items-center gap-1 shrink-0 text-sm">
                        <span>⭐</span>
                        <span className="font-bold">{rating}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-secondary font-bold text-lg">${price}</span>
                        <span className="text-gray-400 text-sm line-through">${originalPrice}</span>
                    </div>
                    <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">
                        {discount}% Off
                    </span>
                </div>
            </div>
        </article>
    )
}