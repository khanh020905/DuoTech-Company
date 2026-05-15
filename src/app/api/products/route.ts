import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

function generateSlug(title: string): string {
  const map: Record<string, string> = {
    a: 'àáạảãâầấậẩẫăằắặẳẵ', e: 'èéẹẻẽêềếệểễ',
    i: 'ìíịỉĩ', o: 'òóọỏõôồốộổỗơờớợởỡ',
    u: 'ùúụủũưừứựửữ', y: 'ỳýỵỷỹ', d: 'đ',
  };
  let s = title.toLowerCase();
  for (const [latin, viet] of Object.entries(map)) {
    s = s.replace(new RegExp(`[${viet}]`, 'g'), latin);
  }
  return s.replace(/\s+/g, '-').replace(/[^\w-]/g, '').replace(/-+/g, '-');
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const isAdmin = searchParams.get('admin') === 'true';
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || '-createdAt';

    await dbConnect();

    const query: any = isAdmin ? {} : { isPublished: true };

    if (category) query.category = category;
    if (featured === 'true') query.isFeatured = true;
    if (search) query.$text = { $search: search };

    const products = await Product.find(query).sort(sort).limit(isAdmin ? 200 : 20);

    return NextResponse.json(products);
  } catch (error: any) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();

    const { title, category, thumbnailUrl } = body;
    if (!title || !category || !thumbnailUrl) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    if (!body.description) body.description = '';
    if (!body.slug) body.slug = generateSlug(title);

    if (typeof body.tags === 'string') body.tags = body.tags.split(',').map((t: string) => t.trim()).filter(Boolean);
    if (typeof body.techStack === 'string') body.techStack = body.techStack.split(',').map((t: string) => t.trim()).filter(Boolean);
    if (typeof body.screenshots === 'string') body.screenshots = body.screenshots.split(',').map((t: string) => t.trim()).filter(Boolean);

    const existing = await Product.findOne({ slug: body.slug });
    if (existing) body.slug = `${body.slug}-${Date.now()}`;

    const product = await Product.create(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: error?.message || 'Internal Server Error' }, { status: 500 });
  }
}
