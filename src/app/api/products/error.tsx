'use client';
import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    
    return (
        <div>
            <h2 className="text-red-500 font-bold">Error</h2>
            <p>{error.message}</p>

            <button
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
                onClick={() => reset()}
            >
                Try again
            </button>
        </div>
    );
}