export const ProductCardSkeleton = () => {
    return (
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm @md:flex">
            <div className="relative bg-blue-50 p-6">
                <div className="w-full h-44 bg-gray-200 animate-pulse rounded-lg"></div>
            </div>
            <div className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-12"></div>
                </div>
                <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2"></div>
                <div className="flex items-center justify-between">
                    <div className="h-6 bg-gray-200 animate-pulse rounded w-24"></div>
                    <div className="h-6 bg-gray-200 animate-pulse rounded w-12"></div>
                </div>
            </div>
        </article>
    );
};