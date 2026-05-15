import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import ClientAccount from '@/models/ClientAccount';
import Project from '@/models/Project';
import { verifyToken, hashPassword } from '@/lib/auth';
import { sendWelcomeEmail } from '@/lib/email';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('ez_auth_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || !['admin', 'super_admin'].includes(payload.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const clients = await ClientAccount.find({}).select('-passwordHash').sort({ createdAt: -1 });

    return NextResponse.json(clients);
  } catch (error) {
    console.error('Error fetching clients:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('ez_auth_token')?.value;

    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = verifyToken(token);
    if (!payload || !['admin', 'super_admin'].includes(payload.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('1. Starting POST /api/admin/clients');
    const { domain: rawDomain, companyName, email, phone, plan, warrantyMonths, projectId, plainPassword } = await request.json();
    
    // Normalize domain: remove protocol and trailing slashes
    let domain = rawDomain;
    if (domain) {
      domain = domain.replace(/^(https?:\/\/)/, '').replace(/\/$/, '');
    }
    console.log('2. Request body parsed:', { domain, companyName, email });

    if (!domain || !companyName || !plainPassword) {
      return NextResponse.json({ error: 'domain, companyName, and plainPassword are required' }, { status: 400 });
    }

    console.log('3. Connecting to DB');
    await dbConnect();
    console.log('4. DB Connected');

    const passwordHash = await hashPassword(plainPassword);
    const warrantyExpiry = new Date();
    warrantyExpiry.setMonth(warrantyExpiry.getMonth() + (warrantyMonths || 12));

    console.log('5. Creating client in DB');
    const client = await ClientAccount.create({
      domain,
      companyName,
      email,
      phone,
      plan: plan || 'standard',
      warrantyExpiry,
      passwordHash,
      status: 'active',
    });
    console.log('6. Client created:', client._id);

    if (projectId && mongoose.Types.ObjectId.isValid(projectId)) {
      console.log('7. Linking project:', projectId);
      await Project.findByIdAndUpdate(projectId, { warrantyLinked: client._id });
    }

    // Send Welcome Email with credentials
    if (client.email) {
      console.log('8. Sending welcome email to:', client.email);
      try {
        await sendWelcomeEmail(client.email, client.companyName, client.domain, plainPassword);
        console.log('9. Email sent successfully');
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
      }
    }

    return NextResponse.json({ client: { ...client.toObject(), passwordHash: undefined }, plainPassword }, { status: 201 });
  } catch (error: any) {
    console.error('DETAILED ERROR CREATING CLIENT:', error);
    if (error.code === 11000) {
      return NextResponse.json({ error: 'Domain đã tồn tại trong hệ thống', details: error.keyValue }, { status: 409 });
    }
    return NextResponse.json({ 
      error: 'Internal Server Error', 
      message: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
}
