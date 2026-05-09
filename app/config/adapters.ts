/*
Importa fakestoreAdapter y dummyJsonAdapter
Los agrupa en un objeto con claves descriptivas
Usa satisfies Record<string, IProductRepository> para validar y preservar autocomplete
*/

import { fakestoreAdapter } from "../infrastructure/fakestoreapi";
import { dummyJsonAdapter } from "../infrastructure/dummyjson";
import { IProductRepository } from "../ports/IProductRepository";
import { supabaseAdapter } from "../infrastructure/supabase";

export const adapters = {
    fakestore: fakestoreAdapter,
    dummyjson: dummyJsonAdapter,
    supabase: supabaseAdapter,
} satisfies Record<string, IProductRepository>;

export const activeAdapter = adapters.dummyjson;

/*
export const activeAdapter = 
    process.env.PRODUCT_SOURCE === 'dummyjson' 
        ? adapters.dummyjson 
        : adapters.fakestore;
*/