import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ClientAccount from '@/models/ClientAccount';
import { comparePassword, signToken } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { domain, password } = await request.json();

    const client = await ClientAccount.findOne({ domain });
    if (!client) {
      return NextResponse.json({ error: 'Thông tin đăng nhập không chính xác' }, { status: 401 });
    }

    if (client.status !== 'active') {
      return NextResponse.json({ error: 'Tài khoản đã bị khóa hoặc hết hạn' }, { status: 403 });
    }

    const isMatch = await comparePassword(password, client.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: 'Thông tin đăng nhập không chính xác' }, { status: 401 });
    }

    const token = signToken({ 
      id: client._id, 
      domain: client.domain, 
      role: 'client',
      companyName: client.companyName 
    });

    const response = NextResponse.json({ success: true, client: { domain: client.domain, companyName: client.companyName } });
    
    response.cookies.set('ez_auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Client login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
