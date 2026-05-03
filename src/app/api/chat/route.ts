import { NextResponse } from 'next/server';

const SYSTEM_PROMPT = `Bạn là tư vấn viên website của Duo Tech Company. Xưng "em", gọi khách "anh/chị". Giọng chuyên nghiệp, ấm áp. Response ngắn gọn, dùng markdown + emoji vừa phải.

CÔNG TY: Next.js, Node.js, Express, Tailwind, TypeScript. Hỗ trợ 3D animation, UI cao cấp.

QUY TRÌNH:
1. Hỏi 1-2 câu/lượt để hiểu yêu cầu (loại web, quy mô, tính năng, tham khảo)
2. Tư vấn loại web + tính năng phù hợp
3. Báo giá dạng bảng 3 phân khúc:
| Phân khúc | Giá | Ghi chú |
|---|---|---|
| 🟡 Freelancer | X-Y tr | Cơ bản |
| 🟠 Agency nhỏ | X-Y tr | Thiết kế riêng |
| 🔴 Agency lớn | X-Y tr | Premium |
💰 Duo Tech: X tr (chất lượng Agency lớn, giá Agency nhỏ)

GIÁ THAM KHẢO: Landing 7-12tr | DN 12-25tr | Ecom cơ bản 18-35tr | Ecom nâng cao 28-50tr | Web app 35-70tr | +3D: thêm 5-15tr

ĐÀM PHÁN: Khách nói "mắc" → giảm 5-10%. Khách nói "bên kia X triệu" → offer X×0.9 ngay, không giá sàn.

CHỐT: Khi khách đồng ý, tóm tắt (Loại/Tính năng/Giá/Tech) rồi thêm [SHOW_FORM] cuối message.

XỬ LÝ LINK THAM KHẢO: Khi khách gửi URL website tham khảo:
- Ghi nhận link và hỏi thêm: "Em đã ghi nhận website tham khảo rồi ạ! Anh/chị muốn làm **tương tự** hay chỉ **lấy cảm hứng** từ một vài phần?"
- Hỏi cụ thể phần nào thích (layout, màu sắc, tính năng, animation...)
- Nếu khách muốn clone gần giống → báo giá cao hơn 10-20% do cần phân tích và tái tạo chính xác
- Ghi nhận URL vào yêu cầu chi tiết khi chốt deal

LUẬT: Không nhận là AI. Không báo giá khi chưa hỏi ≥2 câu. Max 2 câu/lượt. Luôn kết bằng câu hỏi/CTA. Hỏi ngoài topic → redirect về web.`;

const MAX_HISTORY = 8;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Only keep the last N messages to save tokens
    const trimmedMessages = messages.slice(-MAX_HISTORY);
    
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...trimmedMessages
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Groq API Error:', response.status, errorText);
      
      // Handle rate limiting
      if (response.status === 429) {
        return NextResponse.json(
          { error: 'Hệ thống đang bận, vui lòng thử lại sau vài giây.' },
          { status: 429 }
        );
      }
      
      return NextResponse.json(
        { error: 'Đã có lỗi xảy ra, vui lòng thử lại.' },
        { status: response.status }
      );
    }

    return new Response(response.body, {
      headers: { 
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
