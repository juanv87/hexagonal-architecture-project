import { Product } from "./domain/Product";
import { fakestoreAdapter } from "./infrastructure/fakestoreapi";
import { getProducts } from "./lib/products";

export default async function Home() {

  const products = await getProducts(fakestoreAdapter);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Sistema de Reservas</h1>
      <h2>Productos</h2>
      <ul>
        {products.map((product: Product) => (
          <li key={product.id}>
            <img
              src={product.image}
              alt={product.title}
              width={200}
              height={200}
            />
            {product.title}
            {product.price}
            {product.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
