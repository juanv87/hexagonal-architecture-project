'use client'

export default function Error({ error, unstable_retry }: {
    error: Error
    unstable_retry: () => void
}) {
    return (
        <div className="flex flex-col h-[calc(100vh-100px)] items-center justify-center gap-4">
            <h1 className="text-xl">Ups! Algo salió mal</h1>
            <p>{error.message}</p>
            <button onClick={() => unstable_retry()} className="bg-secondary text-white px-4 py-2 rounded cursor-pointer">Reintentar</button>
        </div>
    );
}