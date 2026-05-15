import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('ez_auth_token')?.value;
    const payload = token ? verifyToken(token) : null;
    if (!payload || !['admin', 'super_admin'].includes(payload.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    await dbConnect();
    const orders = await Order.find({}).populate('productId', 'title price').sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { productId, customerName, customerEmail, customerPhone, paymentMethod, notes } = await request.json();
    if (!productId || !customerName || !customerEmail || !customerPhone || !paymentMethod) {
      return NextResponse.json({ error: 'Thiếu thông tin bắt buộc' }, { status: 400 });
    }
    await dbConnect();
    const product = await Product.findById(productId);
    if (!product) return NextResponse.json({ error: 'Sản phẩm không tồn tại' }, { status: 404 });

    const order = await Order.create({
      productId,
      customerName,
      customerEmail,
      customerPhone,
      paymentMethod,
      notes,
      totalAmount: product.price,
      status: 'pending',
    });

    await Product.findByIdAndUpdate(productId, { $inc: { purchaseCount: 1 } });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
