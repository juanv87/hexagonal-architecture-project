"use client"
import { SearchIcon } from "../../Icons/IconSearch"
import { useRouter } from "next/navigation";

export const SearchBar = () => {
    const router = useRouter();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const query = formData.get("search") as string;
        if (!query) return;
        router.push(`/search?search=${query}`);
    }

    return (
        <form role="form" onSubmit={handleSubmit} className="flex items-center gap-4">
            <input name="search" className="bg-gray-900 text-white p-2 rounded-lg cursor-pointer hover:bg-gray-900/90" type="text" placeholder="Buscar" />
            <button type="submit" className="bg-secondary text-white p-2 rounded-lg cursor-pointer hover:bg-secondary/90"><SearchIcon /></button>
        </form>
    )
}