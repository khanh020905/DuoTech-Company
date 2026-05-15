import { Resend } from 'resend';

export const sendWelcomeEmail = async (email: string, companyName: string, domain: string, password: string) => {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is missing from environment variables');
      return { success: false, error: 'Missing API Key' };
    }
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: 'EzGroup <onboarding@resend.dev>', // You should verify your domain in Resend to use a custom email
      to: [email],
      subject: `[EzGroup] Thông tin tài khoản Portal - ${companyName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #111;">
          <h1 style="color: #2563eb; font-size: 24px; font-weight: 900; margin-bottom: 24px;">Chào mừng ${companyName} đến với EzGroup!</h1>
          
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
            Tài khoản quản lý bảo hành và hỗ trợ kỹ thuật của bạn đã được khởi tạo thành công. 
            Bạn có thể truy cập Portal khách hàng để theo dõi thời hạn bảo hành và gửi yêu cầu hỗ trợ.
          </p>
          
          <div style="background-color: #f3f4f6; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
            <p style="margin: 0 0 10px 0; font-size: 14px; color: #666; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em;">Thông tin đăng nhập</p>
            <p style="margin: 0; font-size: 16px;"><strong>Domain:</strong> <span style="color: #2563eb;">${domain}</span></p>
            <p style="margin: 10px 0 0 0; font-size: 16px;"><strong>Mật khẩu:</strong> <span style="font-family: monospace; font-weight: bold; background: #fff; padding: 2px 6px; border-radius: 4px;">${password}</span></p>
          </div>
          
          <p style="font-size: 14px; color: #666; margin-bottom: 32px;">
            * Vui lòng truy cập website của bạn và thêm <strong>/portal</strong> vào sau domain để đăng nhập.
          </p>
          
          <a href="https://${domain}/portal" style="display: inline-block; background-color: #2563eb; color: #fff; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: bold; font-size: 16px;">Truy cập Portal ngay</a>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0;" />
          
          <p style="font-size: 12px; color: #999; text-align: center;">
            Đây là email tự động từ hệ thống quản lý EzGroup.<br />
            © ${new Date().getFullYear()} DuoTech - Advanced Solutions.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error('Email service error:', err);
    return { success: false, error: err };
  }
};
