import { NextResponse } from 'next/server';
import emailjs from '@emailjs/nodejs';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      customer_email,
      customer_name,
      expedition_name,
      booking_id,
      total_price,
    } = body;

    if (!customer_email || !customer_name || !expedition_name || !booking_id) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const response = await emailjs.send(
      process.env.EMAILJS_SERVICE_ID as string,
      process.env.EMAILJS_TEMPLATE_ID as string,
      {
        customer_email,      
        customer_name,       
        expedition_name,    
        booking_id,          
        total_price,       
      },
      {
        publicKey: process.env.EMAILJS_PUBLIC_KEY as string,
        privateKey: process.env.EMAILJS_PRIVATE_KEY as string, 
      }
    );

    return NextResponse.json({ success: true, response });
  } catch (error: any) {
    console.error("EMAILJS ERROR:", JSON.stringify(error, null, 2));
    return NextResponse.json(
      { error: 'Failed to send email.', detail: error },
      { status: 500 }
    );
  }
}