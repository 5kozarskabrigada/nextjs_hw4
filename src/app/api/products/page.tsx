import React from 'react';
import { cookies } from 'next/headers';

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }) {
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth');

    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(searchParams)) {
        if (typeof value === 'string') {
            params.append(key, value);
        } 
        
        else if (Array.isArray(value)) {
            value.forEach(v => params.append(key, v));
        }
    }

    const res = await fetch(`http://localhost:3000/api/products?${params.toString()}`, {
        headers: {
            Cookie: authToken ? `auth=${authToken.value}` : '',
        },
        cache: 'no-store',
    });

    if (!res.ok) {
        const errText = await res.text();

        throw new Error(`Failed to fetch: ${res.status} ${res.statusText}\n${errText}`);
    }

    return res.json();
}

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    const products = await getProducts(searchParams);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Our Products</h1>
            <p className="mb-4">Try to add parameters: `?category=fruits&sortBy=price`</p>
            <ul className="list-disc pl-5">

                {products.map((product: any) => (
                    <li key={product.id}>
                        {product.name} ({product.category}) - ${product.price}
                    </li>
                ))}
                 
            </ul>
        </div>
    );
}
