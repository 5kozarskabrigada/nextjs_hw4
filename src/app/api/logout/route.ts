import { NextResponse } from 'next/server';

export async function POST() {

    const response = NextResponse.json(null, { status: 204 });

    response.cookies.set('auth', '', 
    {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 0,
    });

    return response;
}
