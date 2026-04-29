import { Product } from "../domain/Product";

// PUERTO
export interface IProductRepository {
    // Contrato: obtener todos los productos.
    // La implementación concreta (fakestoreapi, postgres, mongo, etc.) no importa acá.
    findAll(): Promise<Product[]>;
    /*findById(id: number): Promise<Product | null>;
    create(product: Omit<Product, 'id'>): Promise<Product>;
    update(id: number, product: Partial<Product>): Promise<Product | null>;
    delete(id: number): Promise<boolean>;*/
}