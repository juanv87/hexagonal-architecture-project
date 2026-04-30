// lib/products.ts: es conceptualmente un use case de Clean Architecture implementado como función suelta al estilo Hexagonal.
/*
Cada use case tiene una sola responsabilidad: orquestar entidades de dominio y puertos para cumplir un caso de uso del negocio. Son explícitos, nominados, y viven en su propia carpeta.
lib/products.ts con getProducts() cumple ese rol — pero sin la formalidad de llamarlo use case ni darle su propia estructura de clase/módulo.
*/
import { Product } from "../domain/Product";
import { IProductRepository } from "../ports/IProductRepository";

export async function getProductById(productRepository: IProductRepository, id: number): Promise<Product | null> {
    const product = await productRepository.findById(id);
    return product;
}