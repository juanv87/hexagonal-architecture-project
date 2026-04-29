import { adapters } from "./config/adapters";
import { Product } from "./domain/Product";
import { getProducts } from "./lib/products";

export default async function Home() {

  const products = await getProducts(adapters.fakestore);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Sistema de Reservas</h1>
      <h2>Productos</h2>
      <ul className="container grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product: Product) => (
          <li className="@container" key={product.id}>
            <article className="flex flex-col @md:flex-row">
              <img
                src={product.image}
                alt={product.title}
                width={200}
                height={200}
              />
              {product.title}
              {product.price}
              {product.description}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
