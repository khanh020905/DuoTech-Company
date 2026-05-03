import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import mongoose from 'mongoose';

// Define Lead schema inline (or import from a models file)
const LeadSchema = new mongoose.Schema({
  // Customer fills
  name: { type: String, required: true },
  phone: { type: String, required: false },
  email: { type: String, required: true },
  budgetRange: { type: String, required: false },
  deadline: { type: String, default: '' },

  // AI auto-fills (extracted from chat)
  websiteType: { type: String, default: '' },
  requirements: { type: String, default: '' },
  agreedPrice: { type: String, default: '' },
  chatTranscript: { type: Array, default: [] },

  // System
  status: { type: String, enum: ['new', 'contacted', 'in_progress', 'closed'], default: 'new' },
}, { timestamps: true });

const Lead = mongoose.models.Lead || mongoose.model('Lead', LeadSchema);

export async function POST(req: Request) {
  try {
    await dbConnect();
    console.log('MongoDB Connection State:', mongoose.connection.readyState);

    let body;
    try {
      body = await req.json();
    } catch (e) {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }

    const { name, phone, email, budgetRange, deadline, chatTranscript, solution, description } = body;

    if (!name || !email) {
      console.log('Missing fields:', { name, email });
      return NextResponse.json({ error: 'Missing required fields: name and email are required' }, { status: 400 });
    }

    // Extract AI-generated summary from chat transcript
    let websiteType = '';
    let requirements = '';
    let agreedPrice = '';

    // Look through the chat for the AI's summary (usually in the last few messages)
    if (chatTranscript && chatTranscript.length > 0) {
      const assistantMessages = chatTranscript
        .filter((msg: { role: string }) => msg.role === 'assistant')
        .map((msg: { content: string }) => msg.content);

      for (const msg of assistantMessages) {
        // Try to extract website type
        const typeMatch = msg.match(/\*\*Loại(?:\s+website)?:\*\*\s*(.+)/i);
        if (typeMatch) websiteType = typeMatch[1].trim();

        // Try to extract requirements
        const reqMatch = msg.match(/\*\*Tính năng(?:\s+chính)?:\*\*\s*(.+)/i);
        if (reqMatch) requirements = reqMatch[1].trim();

        // Try to extract agreed price
        const priceMatch = msg.match(/\*\*Báo giá:\*\*\s*(.+)/i);
        if (priceMatch) agreedPrice = priceMatch[1].trim();
      }
    }

    console.log('Received Lead Submission:', body);

    const lead = await Lead.create({
      name,
      phone: phone || '',
      email,
      budgetRange: budgetRange || 'N/A',
      deadline: deadline || '',
      websiteType: websiteType || solution || '',
      requirements: requirements || description || '',
      agreedPrice: agreedPrice || '',
      chatTranscript: chatTranscript || [],
      status: 'new',
    });

    return NextResponse.json({ success: true, leadId: lead._id }, { status: 201 });
  } catch (error: any) {
    console.error('Lead API Error Detail:', error.message, error.stack);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const leads = await Lead.find().sort({ createdAt: -1 });
    return NextResponse.json(leads);
  } catch (error) {
    console.error('Lead GET Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
