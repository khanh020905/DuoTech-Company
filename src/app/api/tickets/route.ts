import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import Ticket from '@/models/Ticket';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('ez_auth_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    
    let tickets;
    if (payload.role === 'client') {
      tickets = await Ticket.find({ clientId: payload.id }).sort({ createdAt: -1 });
    } else {
      // Admin sees all tickets, populate client info
      tickets = await Ticket.find({}).populate('clientId', 'companyName domain').sort({ createdAt: -1 });
    }

    return NextResponse.json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('ez_auth_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'client') {
      return NextResponse.json({ error: 'Only clients can create tickets' }, { status: 403 });
    }

    const { title, description, severity, attachments } = await request.json();

    await dbConnect();
    const newTicket = await Ticket.create({
      clientId: payload.id,
      title,
      description,
      severity,
      attachments: attachments || [],
      status: 'open'
    });

    return NextResponse.json(newTicket, { status: 201 });
  } catch (error) {
    console.error('Error creating ticket:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
