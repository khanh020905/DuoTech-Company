import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { url } = await request.json();
    if (!url) return NextResponse.json({ error: 'URL is required' }, { status: 400 });

    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;

    // thum.io — no explicit width (avoids black bar padding), crop to 900px for full hero
    const screenshotUrl = `https://image.thum.io/get/crop/900/noanimate/${normalizedUrl}`;

    return NextResponse.json({ screenshotUrl });
  } catch (error: any) {
    return NextResponse.json({ error: 'Không thể tạo screenshot URL' }, { status: 500 });
  }
}
