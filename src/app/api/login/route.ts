import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { username, password } = body;

        if (username === 'admin' && password === '1234') 
        {
            const response = NextResponse.json(
                { message: 'Login successful' },
                { status: 200 }
            );

            response.cookies.set('auth', 'token123', 
            {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                path: '/',
                maxAge: 60 * 60,
            });

            return response;
        }

        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    } 
    
    catch (error) {
        return NextResponse.json({ message: 'Bad Request' }, { status: 400 });
    }
}
