"use client";

import { createContext, useContext } from "react";

export type Locale = "vi" | "en";

export const translations = {
  vi: {
    // Navbar
    nav: {
      services: "DỊCH VỤ",
      portfolio: "DỰ ÁN",
      pricing: "BẢNG GIÁ",
      about: "VỀ CHÚNG TÔI",
      contact: "LIÊN HỆ",
    },

    // Hero
    hero: {
      headline: "GO BEYOND LIMITS",
      subline: "Đột phá công nghệ cùng DUO TECH Company",
      cta: "Khám phá ngay",
    },

    // Services
    services: {
      badge: "DỊCH VỤ CỦA CHÚNG TÔI",
      title1: "Giải pháp ",
      titleHighlight: "toàn diện",
      title2: " cho doanh nghiệp",
      subtitle:
        "Từ AI thông minh đến Automation mạnh mẽ — chúng tôi cung cấp mọi thứ bạn cần để số hóa.",
      items: [
        {
          title: "AI Solutions",
          subtitle: "Giải pháp AI thông minh",
          description:
            "Xây dựng AI Agents đa ngôn ngữ, Chatbot thông minh, Computer Vision, NLP, Machine Learning tùy chỉnh cho doanh nghiệp.",
          features: [
            "AI Agents & Chatbot",
            "Computer Vision",
            "NLP & Xử lý ngôn ngữ",
            "Machine Learning",
          ],
        },
        {
          title: "N8N Automation",
          subtitle: "Tự động hóa quy trình",
          description:
            "Tự động hóa workflow phức tạp với N8N, tích hợp hơn 500+ ứng dụng, tiết kiệm đến 70% thời gian vận hành.",
          features: [
            "500+ App tích hợp",
            "Workflow phức tạp",
            "Tiết kiệm 70% thời gian",
            "Giám sát realtime",
          ],
        },
        {
          title: "Premium Digital Accounts",
          subtitle: "Tài Khoản Số Premium",
          description:
            "Cung cấp tài khoản premium ổn định: OpenAI, Claude, Midjourney, Cloud VPS, API keys… giá tốt, bảo mật cao.",
          features: [
            "OpenAI & Claude API",
            "Cloud VPS & Hosting",
            "API Keys premium",
            "Support kỹ thuật 24/7",
          ],
        },
        {
          title: "Custom Development",
          subtitle: "Phát triển Web/App tùy chỉnh",
          description:
            "Phát triển website, ứng dụng di động tích hợp AI theo yêu cầu, tối ưu hiệu suất và trải nghiệm người dùng.",
          features: [
            "Next.js & React",
            "Mobile App",
            "UI/UX Design",
            "Tích hợp AI",
          ],
        },
      ],
    },

    // Portfolio
    portfolio: {
      badge: "PORTFOLIO",
      title: "Dự án ",
      titleHighlight: "đã thực hiện",
      subtitle: "Những sản phẩm thực tế chúng tôi đã xây dựng cho khách hàng.",
      projects: {
        eztravel: {
          title: "EZTravel",
          description:
            "Nền tảng đặt tour Đà Nẵng tích hợp AI Chatbot đa ngôn ngữ, đề xuất lịch trình thông minh.",
        },
        unibuddy: {
          title: "UniBuddy Campus",
          description:
            "Công cụ hỗ trợ sinh viên: tra cứu lịch học, quản lý deadline, kết nối cộng đồng.",
        },
        finder: {
          title: "Finder Campus",
          description:
            "Tìm kiếm campus thông minh, tích hợp bản đồ và AI khám phá tiện ích xung quanh.",
        },
        ezluyenthi: {
          title: "EZ Luyện Thi",
          description:
            "Nền tảng luyện thi tích hợp AI Tutor, phân tích kết quả và đề thi thực chiến.",
        },
        fptgame: {
          title: "FPT Game",
          description:
            "Nền tảng game tương tác gamification, giúp sinh viên vừa chơi vừa học hiệu quả.",
        },
        courses: {
          title: "Web Khóa Học",
          description:
            "Nền tảng khóa học lập trình trực tuyến, hỗ trợ học viên tiếp cận kiến thức công nghệ.",
        },
        language: {
          title: "Web Ngoại Ngữ",
          description:
            "Ứng dụng học ngoại ngữ tương tác, hỗ trợ luyện tập từ vựng và ngữ pháp hiệu quả.",
        },
        corporate: {
          title: "Web Công Ty",
          description:
            "Website giới thiệu công ty chuyên nghiệp, thiết kế hiện đại và tối ưu trải nghiệm.",
        },
        aitools: {
          title: "Web Tool AI",
          description:
            "Công cụ AI hỗ trợ tự động hóa, tối ưu quy trình làm việc và nâng cao năng suất.",
        },
        hexaland: {
          title: "Hexa Land",
          description:
            "Nền tảng bất động sản tích hợp bản đồ, tìm kiếm thông minh và chatbot hỗ trợ.",
        },
        medical: {
          title: "Medical Tech",
          description:
            "Nền tảng y tế công nghệ, hỗ trợ quản lý và bán thiết bị y tế trực tuyến.",
        },
      },
    },

    // Pricing
    pricing: {
      badge: "BẢNG GIÁ WEBSITE",
      title: "Nhận Code Website ",
      titleHighlight: "Theo Yêu Cầu",
      banner: {
        main: "🔥 Nhận code web thuê",
        price: "giá từ 2 TRIỆU",
        mid: "— Hosting + Tên miền + Bảo hành 12 tháng + Tích hợp",
        ai: "Chatbot AI",
        end: "nếu yêu cầu",
        sub1: "Hơn",
        sub2: "10+ dự án",
        sub3: "đã hoàn thành thành công — Xem portfolio bên trên ↑",
      },
      plans: [
        {
          name: "Gói Cơ Bản",
          delivery: "7-10 ngày",
          price: "2.000.000",
          priceNote: "VNĐ",
          from: "Từ",
          description:
            "Website giới thiệu chuyên nghiệp, phù hợp cá nhân & startup muốn hiện diện online nhanh chóng.",
          features: [
            "Landing page / Website giới thiệu",
            "5-7 trang nội dung",
            "Template tùy chỉnh theo brand",
            "Responsive hoàn hảo (Mobile + PC)",
            "Chuẩn SEO cơ bản (meta, sitemap)",
            "Tặng tên miền .com/.vn năm đầu",
            "Hosting chất lượng cao 1 năm",
            "SSL miễn phí (HTTPS)",
            "Bảo hành lỗi 12 tháng",
            "Hỗ trợ cập nhật nhỏ 3 tháng",
          ],
          cta: "LIÊN HỆ NGAY",
        },
        {
          name: "Gói Tiêu Chuẩn",
          delivery: "10-15 ngày",
          price: "5.000.000 – 8.000.000",
          priceNote: "VNĐ",
          from: "Từ",
          description:
            "Web bán hàng / doanh nghiệp đầy đủ tính năng, tích hợp thanh toán & quản trị nội dung.",
          features: [
            "Website bán hàng / doanh nghiệp",
            "Thiết kế UI/UX riêng theo yêu cầu",
            "Tích hợp thanh toán online",
            "Admin Dashboard quản lý nội dung",
            "Tối ưu tốc độ (Core Web Vitals)",
            "SEO nâng cao (Schema, Open Graph)",
            "Tặng tên miền .com/.vn năm đầu",
            "Hosting cao cấp 1 năm",
            "SSL miễn phí (HTTPS)",
            "Bảo hành lỗi 12 tháng",
            "Hỗ trợ cập nhật nhỏ 6 tháng",
            "Tích hợp Google Analytics & Search Console",
          ],
          cta: "LIÊN HỆ NGAY",
        },
        {
          name: "Gói Nâng Cao",
          delivery: "15-21 ngày",
          price: "10.000.000+",
          priceNote: "VNĐ",
          from: "Từ",
          description:
            "Web tùy chỉnh full-stack, tích hợp AI/Chatbot/N8N, API phức tạp, bảo mật cao cấp.",
          features: [
            "Web tùy chỉnh full-stack (Next.js / React)",
            "Tích hợp AI Chatbot thông minh",
            "N8N Automation workflows",
            "API phức tạp & hệ thống backend",
            "Bảo mật cao cấp (2FA, encryption)",
            "UI/UX Design premium từ Figma",
            "Tặng tên miền .com/.vn năm đầu",
            "Cloud hosting premium 1 năm",
            "SSL miễn phí (HTTPS)",
            "Bảo hành lỗi 12 tháng",
            "Hỗ trợ cập nhật & bảo trì 6 tháng",
            "Training sử dụng hệ thống",
            "Source code bàn giao 100%",
          ],
          cta: "LIÊN HỆ NGAY",
        },
      ],
      popularBadge: "PHỔ BIẾN NHẤT",
      highlights: [
        "Tên miền + Hosting miễn phí năm đầu",
        "Bảo hành lỗi 12 tháng",
        "Giao hàng nhanh 7-21 ngày",
        "Hỗ trợ 24/7 qua Zalo / SĐT",
        "Tích hợp Chatbot AI nếu yêu cầu",
        "Tư vấn miễn phí trước khi làm",
      ],
      ctaSection: {
        title: "Bạn chưa chắc cần gói nào? ",
        titleHighlight: "Tư vấn miễn phí!",
        subtitle:
          "Gọi ngay hoặc nhắn Zalo để được tư vấn gói phù hợp nhất với nhu cầu và ngân sách. Không mất phí, không cam kết.",
        phoneCta: "GỌI NGAY: 0335 111 783",
        zaloCta: "GỬI YÊU CẦU QUA ZALO",
      },
    },

    // Why Us
    whyUs: {
      badge: "TẠI SAO CHỌN CHÚNG TÔI",
      title: "Tại sao chọn ",
      titleHighlight: "DuoTechCompany?",
      subtitle:
        "Chúng tôi không chỉ code — chúng tôi là đối tác công nghệ đồng hành cùng sự phát triển bền vững của doanh nghiệp bạn.",
      cta: "LIÊN HỆ NGAY: 0335 111 783",
      founders: {
        title: "Đội Ngũ Sáng Lập",
        achievement: "🏆 Nhà Vô Địch Cuộc Thi Web Design - FPT University",
        foundersList: [
          {
            name: "Trần Văn Thuần",
            role: "Founder - Fullstack Developer & HR Manager",
            bio: "Chuyên gia trong lĩnh vực FE & BE, đảm nhiệm vai trò quản lý nhân sự tại DUO TECH. Với tư duy tối ưu và kinh nghiệm lập trình đa dạng.",
          },
          {
            name: "Lê Nguyên Quốc Khánh",
            role: "Co-Founder",
            bio: "Cộng sự chiến lược, cùng đồng hành kiến tạo những giải pháp công nghệ đột phá.",
          },
        ],
        missionTitle: "Sứ Mệnh Của Chúng Tôi",
        missionDesc: "Cam kết dùng chất xám để tạo ra giá trị thực cho những nhà kinh doanh và doanh nghiệp SME. Chúng tôi cung cấp các chiến lược phát triển bền vững cùng sự ứng dụng công nghệ hiện đại, giúp doanh nghiệp bứt phá mọi giới hạn.",
        articleLink: "Xem bài báo về thành tựu",
      },
      features: [
        {
          title: "Phát triển nhanh chóng",
          description:
            "Quy trình Agile linh hoạt, sprint review liên tục. MVP hoàn chỉnh chỉ trong 1 tuần, sẵn sàng test với khách hàng thực.",
          badge: "< 1 TUẦN CHO MVP",
        },
        {
          title: "Chi phí tối ưu cao",
          description:
            "Không phí ẩn, báo giá minh bạch ngay từ đầu. Tiết kiệm 40-60% so với mặt bằng thị trường mà vẫn đảm bảo chất lượng.",
          badge: "40-60% TIẾT KIỆM",
        },
        {
          title: "Hỗ trợ 24/7 Premium",
          description:
            "Team Việt Nam & quốc tế sẵn sàng nhiều múi giờ. Phản hồi nhanh qua Zalo, Telegram, Email — không bao giờ để bạn chờ lâu.",
          badge: "< 15 PHÚT PHẢN HỒI",
        },
        {
          title: "Bảo mật tuyệt đối",
          description:
            "Code review nghiêm ngặt, testing tự động, CI/CD pipeline hoàn chỉnh. Uptime cam kết 99.99% với monitoring 24/7.",
          badge: "99.99% UPTIME",
        },
      ],
    },

    // Testimonials
    testimonials: {
      badge: "ĐÁNH GIÁ TỪ KHÁCH HÀNG",
      title: "Khách hàng ",
      titleHighlight: "nói gì?",
      subtitle1: "Hơn ",
      subtitleHighlight: "50+ khách hàng",
      subtitle2: " đã tin tưởng và thành công cùng DuoTechCompany.",
    },

    // Contact
    contact: {
      title: "Sẵn sàng ",
      titleHighlight: "nâng tầm",
      titleEnd: " doanh nghiệp?",
      subtitle:
        "Để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí trong vòng 24 giờ.",
      form: {
        nameLabel: "Họ và tên",
        namePlaceholder: "Nguyễn Văn A",
        contactLabel: "Email / Zalo / SĐT",
        contactPlaceholder: "email@example.com",
        serviceLabel: "Dịch vụ quan tâm",
        serviceDefault: "— Chọn dịch vụ —",
        serviceOptions: [
          "AI Solutions & AI Agents",
          "N8N Automation",
          "Tài khoản số premium",
          "Custom Web/App Development",
          "Tư vấn chung",
        ],
        messageLabel: "Tin nhắn",
        messagePlaceholder: "Mô tả ngắn về nhu cầu...",
        submitIdle: "GỬI YÊU CẦU TƯ VẤN",
        submitSending: "ĐANG GỬI...",
        submitSent: "ĐÃ GỬI THÀNH CÔNG",
      },
      info: {
        quickTitle: "Liên hệ nhanh — Trần Văn Thuần",
        email: "Email",
        hotline: "Hotline",
        zalo: "Zalo",
        address: "Địa chỉ",
        addressValue: "Khu đô thị FPT, Đà Nẵng",
        needNow: "Cần tư vấn ngay?",
        needNowSub: "Gọi hoặc nhắn Zalo trực tiếp — phản hồi trong 30 phút.",
        callCta: "GỌI: 0335 111 783",
        zaloCta: "CHAT QUA ZALO",
      },
    },

    // Footer
    footer: {
      ctaTitle: "Định chuẩn mới cho giải pháp số.",
      ctaSub:
        "DuoTech là hệ điều hành dành cho doanh nghiệp và những nhà kiến tạo tương lai. Nhanh chóng, bảo mật, và tinh giản để tối đa hóa hiệu suất vận hành.",
      bookDemo: "Đặt lịch tư vấn miễn phí",
      viewPricing: "Xem bảng giá",
      poweredBy: "POWERED BY TRUSTED TECHNOLOGIES",
      copyright: "© 2026 DUOTECH SYSTEMS.",
      rights: "ALL RIGHTS RESERVED.",
    },
  },
  en: {
    // Navbar
    nav: {
      services: "SERVICES",
      portfolio: "PORTFOLIO",
      pricing: "PRICING",
      about: "ABOUT US",
      contact: "CONTACT",
    },

    // Hero
    hero: {
      headline: "GO BEYOND LIMITS",
      subline: "Breakthrough technology with DUO TECH Company",
      cta: "Discover Now",
    },

    // Services
    services: {
      badge: "OUR SERVICES",
      title1: "Comprehensive ",
      titleHighlight: "solutions",
      title2: " for your business",
      subtitle:
        "From intelligent AI to powerful Automation — we provide everything you need to digitize your business.",
      items: [
        {
          title: "AI Solutions",
          subtitle: "Intelligent AI Solutions",
          description:
            "Building multilingual AI Agents, intelligent Chatbots, Computer Vision, NLP, and custom Machine Learning for enterprises.",
          features: [
            "AI Agents & Chatbot",
            "Computer Vision",
            "NLP & Language Processing",
            "Machine Learning",
          ],
        },
        {
          title: "N8N Automation",
          subtitle: "Process Automation",
          description:
            "Automate complex workflows with N8N, integrating 500+ applications, saving up to 70% of operational time.",
          features: [
            "500+ App Integrations",
            "Complex Workflows",
            "Save 70% Time",
            "Realtime Monitoring",
          ],
        },
        {
          title: "Premium Digital Accounts",
          subtitle: "Digital Account Services",
          description:
            "Providing stable premium accounts: OpenAI, Claude, Midjourney, Cloud VPS, API keys — great pricing, high security.",
          features: [
            "OpenAI & Claude API",
            "Cloud VPS & Hosting",
            "Premium API Keys",
            "24/7 Tech Support",
          ],
        },
        {
          title: "Custom Development",
          subtitle: "Custom Web/App Development",
          description:
            "Developing websites, mobile applications integrated with AI on demand, optimizing performance and user experience.",
          features: [
            "Next.js & React",
            "Mobile App",
            "UI/UX Design",
            "AI Integration",
          ],
        },
      ],
    },

    // Portfolio
    portfolio: {
      badge: "PORTFOLIO",
      title: "Projects ",
      titleHighlight: "we've delivered",
      subtitle:
        "Real products we've built for our clients across industries.",
      projects: {
        eztravel: {
          title: "EZTravel",
          description:
            "Da Nang tour booking platform with multilingual AI Chatbot and smart itinerary recommendations.",
        },
        unibuddy: {
          title: "UniBuddy Campus",
          description:
            "Student support tool: schedule lookup, deadline management, community connection.",
        },
        finder: {
          title: "Finder Campus",
          description:
            "Smart campus search, with integrated maps and AI for discovering nearby amenities.",
        },
        ezluyenthi: {
          title: "EZ Exam Prep",
          description:
            "Exam preparation platform with AI Tutor, result analysis, and realistic practice tests.",
        },
        fptgame: {
          title: "FPT Game",
          description:
            "Interactive gamification platform, helping students learn effectively through play.",
        },
        courses: {
          title: "Course Platform",
          description:
            "Online programming course platform, helping learners access technology knowledge.",
        },
        language: {
          title: "Language Learning",
          description:
            "Interactive language learning app, supporting effective vocabulary and grammar practice.",
        },
        corporate: {
          title: "Corporate Website",
          description:
            "Professional company introduction website, modern design and optimized experience.",
        },
        aitools: {
          title: "AI Tools Hub",
          description:
            "AI-powered tools for automation, workflow optimization, and productivity enhancement.",
        },
        hexaland: {
          title: "Hexa Land",
          description:
            "Real estate platform with integrated maps, smart search, and support chatbot.",
        },
        medical: {
          title: "Medical Tech",
          description:
            "Healthcare technology platform, managing and selling medical equipment online.",
        },
      },
    },

    // Pricing
    pricing: {
      badge: "WEBSITE PRICING",
      title: "Get Custom Website ",
      titleHighlight: "On Demand",
      banner: {
        main: "🔥 Custom web development",
        price: "starting from $80 USD",
        mid: "— Hosting + Domain + 12-month warranty + Optional",
        ai: "AI Chatbot",
        end: "integration",
        sub1: "Over",
        sub2: "10+ projects",
        sub3: "successfully completed — See our portfolio above ↑",
      },
      plans: [
        {
          name: "Basic Plan",
          delivery: "7-10 days",
          price: "$80 – $150",
          priceNote: "USD",
          from: "From",
          description:
            "Professional presentation website, perfect for individuals & startups wanting a quick online presence.",
          features: [
            "Landing page / Presentation website",
            "5-7 content pages",
            "Customized brand template",
            "Fully responsive (Mobile + Desktop)",
            "Basic SEO (meta, sitemap)",
            "Free .com/.vn domain for 1st year",
            "Premium hosting for 1 year",
            "Free SSL (HTTPS)",
            "12-month bug warranty",
            "Minor updates support for 3 months",
          ],
          cta: "CONTACT NOW",
        },
        {
          name: "Standard Plan",
          delivery: "10-15 days",
          price: "$200 – $350",
          priceNote: "USD",
          from: "From",
          description:
            "E-commerce / enterprise website with full features, payment integration & content management.",
          features: [
            "E-commerce / Enterprise website",
            "Custom UI/UX design",
            "Online payment integration",
            "Admin Dashboard for content management",
            "Speed optimization (Core Web Vitals)",
            "Advanced SEO (Schema, Open Graph)",
            "Free .com/.vn domain for 1st year",
            "Premium hosting for 1 year",
            "Free SSL (HTTPS)",
            "12-month bug warranty",
            "Minor updates support for 6 months",
            "Google Analytics & Search Console",
          ],
          cta: "CONTACT NOW",
        },
        {
          name: "Advanced Plan",
          delivery: "15-21 days",
          price: "$400+",
          priceNote: "USD",
          from: "From",
          description:
            "Full-stack custom web, AI/Chatbot/N8N integration, complex APIs, advanced security.",
          features: [
            "Full-stack custom web (Next.js / React)",
            "Smart AI Chatbot integration",
            "N8N Automation workflows",
            "Complex APIs & backend systems",
            "Advanced security (2FA, encryption)",
            "Premium UI/UX Design from Figma",
            "Free .com/.vn domain for 1st year",
            "Premium cloud hosting for 1 year",
            "Free SSL (HTTPS)",
            "12-month bug warranty",
            "Updates & maintenance for 6 months",
            "System training sessions",
            "100% source code handover",
          ],
          cta: "CONTACT NOW",
        },
      ],
      popularBadge: "MOST POPULAR",
      highlights: [
        "Free domain + Hosting for 1st year",
        "12-month bug warranty",
        "Fast delivery in 7-21 days",
        "24/7 support via Zalo / Phone",
        "AI Chatbot integration on request",
        "Free consultation before starting",
      ],
      ctaSection: {
        title: "Not sure which plan you need? ",
        titleHighlight: "Free consultation!",
        subtitle:
          "Call or message us on Zalo for a free consultation on the best plan for your needs and budget. No fees, no commitment.",
        phoneCta: "CALL NOW: 0335 111 783",
        zaloCta: "SEND REQUEST VIA ZALO",
      },
    },

    // Why Us
    whyUs: {
      badge: "WHY CHOOSE US",
      title: "Why choose ",
      titleHighlight: "DuoTechCompany?",
      subtitle:
        "We don't just write code — we are your technology partner for sustainable business growth.",
      cta: "CONTACT NOW: 0335 111 783",
      founders: {
        title: "Foundation Team",
        achievement: "🏆 Champions of Web Design Competition - FPT University",
        foundersList: [
          {
            name: "Trần Văn Thuần",
            role: "Founder - Fullstack Developer & HR Manager",
            bio: "Expert in FE & BE, in charge of HR management at DUO TECH. With a mindset for optimization and diverse programming experience.",
          },
          {
            name: "Lê Nguyên Quốc Khánh",
            role: "Co-Founder",
            bio: "Strategic associate, accompanying us in creating breakthrough technology solutions.",
          },
        ],
        missionTitle: "Our Mission",
        missionDesc: "Committed to using our expertise to create real value for entrepreneurs and SME businesses. We provide sustainable development strategies and the application of modern technology, helping businesses break through all limits.",
        articleLink: "Read about our achievements",
      },
      features: [
        {
          title: "Rapid Development",
          description:
            "Agile methodology with continuous sprint reviews. Complete MVP in just 1 week, ready to test with real users.",
          badge: "< 1 WEEK FOR MVP",
        },
        {
          title: "Optimized Costs",
          description:
            "No hidden fees, transparent pricing from day one. Save 40-60% compared to market rates while maintaining quality.",
          badge: "40-60% SAVINGS",
        },
        {
          title: "24/7 Premium Support",
          description:
            "Vietnam & international team available across time zones. Fast response via Zalo, Telegram, Email — we never keep you waiting.",
          badge: "< 15 MIN RESPONSE",
        },
        {
          title: "Absolute Security",
          description:
            "Strict code review, automated testing, complete CI/CD pipeline. 99.99% uptime commitment with 24/7 monitoring.",
          badge: "99.99% UPTIME",
        },
      ],
    },

    // Testimonials
    testimonials: {
      badge: "CLIENT REVIEWS",
      title: "What our clients ",
      titleHighlight: "say?",
      subtitle1: "Over ",
      subtitleHighlight: "50+ clients",
      subtitle2: " have trusted and succeeded with DuoTechCompany.",
    },

    // Contact
    contact: {
      title: "Ready to ",
      titleHighlight: "elevate",
      titleEnd: " your business?",
      subtitle:
        "Leave your information and we'll contact you for a free consultation within 24 hours.",
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "John Doe",
        contactLabel: "Email / Phone",
        contactPlaceholder: "email@example.com",
        serviceLabel: "Service of Interest",
        serviceDefault: "— Select a service —",
        serviceOptions: [
          "AI Solutions & AI Agents",
          "N8N Automation",
          "Premium Digital Accounts",
          "Custom Web/App Development",
          "General Consultation",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Briefly describe your needs...",
        submitIdle: "SUBMIT CONSULTATION REQUEST",
        submitSending: "SENDING...",
        submitSent: "SENT SUCCESSFULLY",
      },
      info: {
        quickTitle: "Quick Contact — Trần Văn Thuần",
        email: "Email",
        hotline: "Hotline",
        zalo: "Zalo",
        address: "Address",
        addressValue: "FPT City, Da Nang, Vietnam",
        needNow: "Need consultation now?",
        needNowSub:
          "Call or message us on Zalo directly — response within 30 minutes.",
        callCta: "CALL: 0335 111 783",
        zaloCta: "CHAT VIA ZALO",
      },
    },

    // Footer
    footer: {
      ctaTitle: "Redefining the digital solution standard.",
      ctaSub:
        "DuoTech is the operating system for businesses and future pioneers. Fast, secure, and streamlined to maximize operational efficiency.",
      bookDemo: "Book a free demo",
      viewPricing: "View pricing",
      poweredBy: "POWERED BY TRUSTED TECHNOLOGIES",
      copyright: "© 2026 DUOTECH SYSTEMS.",
      rights: "ALL RIGHTS RESERVED.",
    },
  },
} as const;

export type Translations = (typeof translations)[Locale];

export const I18nContext = createContext<{
  locale: Locale;
  t: Translations;
  setLocale: (l: Locale) => void;
}>({
  locale: "vi",
  t: translations.vi,
  setLocale: () => {},
});

export function useI18n() {
  return useContext(I18nContext);
}
