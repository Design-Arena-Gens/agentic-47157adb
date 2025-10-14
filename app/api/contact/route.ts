import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateFormData(data: any): { valid: boolean; error?: string } {
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    return { valid: false, error: 'Name is required' };
  }

  if (data.name.trim().length > 100) {
    return { valid: false, error: 'Name must be less than 100 characters' };
  }

  if (!data.email || typeof data.email !== 'string' || data.email.trim().length === 0) {
    return { valid: false, error: 'Email is required' };
  }

  if (!validateEmail(data.email)) {
    return { valid: false, error: 'Invalid email format' };
  }

  if (data.company && typeof data.company === 'string' && data.company.trim().length > 100) {
    return { valid: false, error: 'Company name must be less than 100 characters' };
  }

  if (!data.message || typeof data.message !== 'string' || data.message.trim().length === 0) {
    return { valid: false, error: 'Message is required' };
  }

  if (data.message.trim().length < 10) {
    return { valid: false, error: 'Message must be at least 10 characters' };
  }

  if (data.message.trim().length > 1000) {
    return { valid: false, error: 'Message must be less than 1000 characters' };
  }

  return { valid: true };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const validation = validateFormData(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    const formData: ContactFormData = {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      company: body.company ? body.company.trim() : undefined,
      message: body.message.trim(),
    };

    console.log('Contact form submission received:');
    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      ...formData,
    }, null, 2));

    return NextResponse.json(
      { 
        success: true,
        message: 'Your message has been received. We will contact you soon!'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
