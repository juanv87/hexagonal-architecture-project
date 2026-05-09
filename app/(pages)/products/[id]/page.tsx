import { activeAdapter, adapters } from "@/app/config/adapters"
import { getProductById } from "@/app/lib/product"
import CartButton from "@/app/ui/components/CartButton/CartButton";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductId({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const product = await getProductById(activeAdapter, Number(id))
    if (!product) notFound();

    const {
        title,
        description,
        image,
        price,
        rating
    } = product;

    const ratingInt = Math.round(rating);
    const stars = Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < ratingInt ? "⭐" : " ☆"}</span>
    ))

    return (
        <main className="container mx-auto">
            <div className="my-4 text-sm text-muted-foreground"><Link href="/">Home</Link> &gt; {title}</div>
            <div className="container grid grid-cols-2">
                <div className="col-span-1 object-contain flex justify-center">
                    <img src={image} width={400} height={400} />
                </div>
                <div className="col-span-1 space-y-6">
                    <h1 className="text-4xl font-bold text-secondary">{title}</h1>
                    <p>{description}</p>
                    <p className="font-light text-2xl text-secondary">${price}</p>
                    <p>{stars}</p>
                    <CartButton product={product} />
                </div>
            </div>
        </main>
    )
}