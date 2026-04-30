import { ProductList } from "./ui/components/ProductList/ProductList";
import { Suspense } from "react";
import { ProductListSkeleton } from "./ui/components/Skeletons/ProductList";
import { activeAdapter, adapters } from "./config/adapters";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <header>
        <h1>Catálogo de productos</h1>
        <nav></nav>
      </header>
      <h2>Productos</h2>
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList adapter={activeAdapter} />
      </Suspense>
    </div>
  );
}
