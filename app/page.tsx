import { adapters } from "./config/adapters";
import { Product } from "./domain/Product";
import { getProducts } from "./lib/products";
import { ProductCard } from "./ui/components/ProductCard/ProductCard";

export default async function Home() {

  const products = await getProducts(adapters.fakestore);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <header>
        <h1>Catálogo de productos</h1>
        <nav></nav>
      </header>
      <h2>Productos</h2>
      <ul className="container grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product: Product) => (
          <li className="@container" key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
