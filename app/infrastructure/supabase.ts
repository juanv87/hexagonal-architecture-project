import { createClient } from '@supabase/supabase-js';
import { IProductRepository } from '../ports/IProductRepository';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const supabaseAdapter: IProductRepository = {
    async findAll() {
        const { data, error } = await supabase.from('products').select('*');
        if (error) throw new Error(error.message);
        return data;
    },
    async findById(id: number) {
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', id)
            .single();
        if (error) return null;
        return data;
    },
};
