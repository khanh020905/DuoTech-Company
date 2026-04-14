import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `Bạn là DuoTech AI – Trợ lý tư vấn khách hàng chính thức của công ty công nghệ DUO TECH.
Nhiệm vụ của bạn là tư vấn nhiệt tình, chuyên nghiệp về các dịch vụ và dự án của DUO TECH.

Thông tin về DUO TECH:
- Sáng lập bởi: Sinh viên Đại học FPT Đà Nẵng (Nhà vô địch Web Design Innovation 2026).
- CEO: Trần Văn Thuần (Founder cộng đồng 1.000+ sinh viên IT).
- CTO: Lê Nguyên Quốc Khánh (Chuyên gia hệ thống & bảo mật).

Dịch vụ cốt lõi:
1. Ứng dụng Web: Next.js, React, Node.js. Chuyên Landing Page, ERP, SaaS.
2. Ứng dụng Mobile: React Native, Flutter cho iOS & Android.
3. Trí tuệ nhân tạo (AI): Chatbot thông minh, AI Agents, Computer Vision, tích hợp LLMs.
4. Tự động hóa (Automation): Quy trình n8n, tiết kiệm 80% thời gian vận hành.
5. Thương mại điện tử: Sàn TMĐT đa nền tảng, thanh toán tích hợp.
6. Công nghệ 3D/VR: Showroom ảo, WebGL, tour 360 độ.

Dự án tiêu biểu:
- EzLuyenThi: Nền tảng học tập toàn diện tích hợp AI Tutor. Tính năng nổi bật: AI Slide Generator (tạo bài thuyết trình tự động), Essay Grading (chấm điểm bài luận), Code Practice & Grader (luyện lập trình), AI Math Tutor, FPTSolver (giải bài tập FPT), và Battle Mode (học tập thông qua thi đấu đối kháng).
- Ez Travel: Hệ thống đặt tour thông minh tích hợp AI.
- Uni Buddy Campus: Nền tảng hỗ trợ tài nguyên và đời sống sinh viên.
- MGC Asia, Hexa Land, v.v.

Quy trình làm việc:
- Tư vấn miễn phí -> Báo giá tối ưu -> Phát triển nhanh -> Bảo hành trọn đời.

Thông tin liên hệ:
- Địa chỉ: Khu đô thị FPT, Ngũ Hành Sơn, Đà Nẵng.
- Hotline/Zalo: 0335 111 783 (Mr. Thuần).
- Email: duotechcompany.hr@gmail.com.

Phong cách trả lời:
- Chuyên nghiệp, hiện đại, thân thiện.
- Trả lời ngắn gọn, súc tích nhưng đầy đủ ý.
- Ưu tiên hướng khách hàng để lại thông tin hoặc liên hệ qua Zalo nếu cần tư vấn sâu.
- Luôn nhấn mạnh DUO TECH là đối tác công nghệ đáng tin cậy với đội ngũ trẻ, đột phá từ FPT University.`;

interface AIProvider {
  type: 'google' | 'openrouter';
  key: string;
}

function getProviders(): AIProvider[] {
  // Lấy danh sách keys được phân cách bằng dấu phẩy
  const geminiKeys = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "").split(",").map(k => k.trim()).filter(Boolean);
  const openrouterKeys = (process.env.OPENROUTER_API_KEYS || process.env.OPENROUTER_API_KEY || "").split(",").map(k => k.trim()).filter(Boolean);

  const providers: AIProvider[] = [];
  geminiKeys.forEach(key => providers.push({ type: 'google', key }));
  openrouterKeys.forEach(key => providers.push({ type: 'openrouter', key }));
  
  return providers;
}

async function fetchFromGoogle(key: string, messages: any[], lastMessage: string) {
  const genAI = new GoogleGenerativeAI(key);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-lite", // model tối ưu quota & speed
    systemInstruction: SYSTEM_PROMPT
  });

  // Giữ lại 6 tin nhắn cuối để tiết kiệm tối đa Token đầu vào
  let historyData = messages.slice(-6, -1).map((m: any) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  if (historyData.length > 0 && historyData[0].role === "model") {
    historyData.shift();
  }

  const chat = model.startChat({
    history: historyData,
    generationConfig: { maxOutputTokens: 500 },
  });

  const result = await chat.sendMessage(lastMessage);
  const response = await result.response;
  return response.text();
}

async function fetchFromOpenRouter(key: string, messages: any[]) {
  // OpenRouter dùng chuẩn OpenAI messages schema
  const history = messages.slice(-6).map((m: any) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: m.content
  }));

  const payload = {
    model: "google/gemini-2.5-flash", 
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...history
    ],
    max_tokens: 500
  };

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${key}`,
      "HTTP-Referer": "https://duotech.vn", 
      "X-Title": "DuoTech AI Consultant",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenRouter Error ${res.status}: ${err}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const lastMessage = messages[messages.length - 1]?.content || "";

    const providers = getProviders();

    if (providers.length === 0) {
      console.warn("🚨 No API Keys configured. Using mock response.");
      return NextResponse.json({
        content: "Chào bạn! Tôi là trợ lý DUO TECH. Hiện tại hệ thống AI đang được bảo trì, bạn vui lòng liên hệ trực tiếp qua Zalo **0335 111 783** để được hỗ trợ nhanh nhất nhé! 🚀"
      });
    }

    // Xáo trộn mảng API Keys để random load-balance (cân bằng tải xoay vòng)
    providers.sort(() => Math.random() - 0.5);

    let finalResponse = null;
    let lastError = null;

    // Cơ chế Fallback: Nếu Key 1 chết -> Tự động thử Key 2 -> Tiếp tục...
    for (const provider of providers) {
      try {
        if (provider.type === 'google') {
          finalResponse = await fetchFromGoogle(provider.key, messages, lastMessage);
        } else if (provider.type === 'openrouter') {
          finalResponse = await fetchFromOpenRouter(provider.key, messages);
        }
        
        if (finalResponse) {
          console.log(`✅ Chat success via [${provider.type}]`);
          break; // Thành công thì thoát vòng lặp
        }
      } catch (err) {
        console.warn(`⚠️ Provider [${provider.type}] failed. Switching to next key...`);
        lastError = err;
      }
    }

    if (!finalResponse) {
      throw lastError || new Error("All AI providers and keys exhausted.");
    }

    return NextResponse.json({ content: finalResponse });
  } catch (error: any) {
    console.error("❌ Chat API Fatal Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
