import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validators/contact';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = contactSchema.parse(body);

    // In a real application, you would send an email or save to a database here.
    // Example: await sendEmail(validatedData);
    
    console.log('Contact form submission received:', validatedData);

    return NextResponse.json(
      { message: 'Thank you for your message. We will be in touch shortly.' },
      { status: 200 }
    );
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { message: 'Validation failed', errors: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: 'An unexpected error occurred processing your request.' },
      { status: 500 }
    );
  }
}
