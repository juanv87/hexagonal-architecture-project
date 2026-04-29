import { Product } from "../domain/Product";
import { IProductRepository } from "../ports/IProductRepository";

export async function getProducts(productRepository: IProductRepository): Promise<Product[]> {
    const products = await productRepository.findAll();
    return products;
}