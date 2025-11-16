import { HttpException, HttpStatus } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { config } from 'src/config';

const mailConfig = config.MAILER;
const transporter = nodemailer.createTransport({
  host: mailConfig.MAIL_HOST,
  port: mailConfig.MAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: mailConfig.MAIL_ADDRESS,
    pass: mailConfig.MAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false, // Bỏ qua kiểm tra chứng chỉ
  },
});
async function sendPasswordResetEmail(email: string, resetToken: string) {
  const resetUrl = `${process.env.FRONT_END_URL}/reset-password?token=${resetToken}`;
  const mailOptions = {
    from: `"TTDVVL" <${mailConfig.MAIL_ADDRESS}>`,
    to: email, // Địa chỉ nhận
    subject: 'Đặt lại mật khẩu',
    text: `Bạn đã yêu cầu đặt lại mật khẩu. Vui lòng sử dụng liên kết sau để đặt lại mật khẩu của bạn: ${resetUrl}`,
    html: `<div style="font-family: 'Arial', sans-serif; line-height: 1.5; font-size: 16px; background-color: #f4f4f4; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);">
    <div style="padding: 20px;">
      <img src="${process.env.EMAIL_LOGO_URL}" alt="Logo" style="width: 70px; height: auto; display: block; margin: 0 auto 20px;">

      <h2 style="text-align: center; color: #333333; margin-bottom: 20px;">Đặt lại mật khẩu</h2>

      <p style="color: #333333;">Chào bạn,</p>
      <p style="color: #333333;">Bạn đã yêu cầu đặt lại mật khẩu. Vui lòng sử dụng liên kết sau để tiếp tục quá trình đặt lại mật khẩu của bạn:</p>

      <div style="text-align: center; margin-top: 20px;">
        <a href="${resetUrl}" style="text-decoration: none;">
          <button type="button" style="background-color: #C5221F; color: white; padding: 12px 24px; border: none; border-radius: 5px; cursor: pointer; font-size: 16px;">
            Đặt lại mật khẩu
          </button>
        </a>
      </div>
    </div>

    <div style="background-color: #f0f0f0; padding: 10px; text-align: center;">
      <p style="color: #666666; font-size: 14px; margin: 0;">Email được gửi từ TTDVVL. Vui lòng không phản hồi vào email này.</p>
    </div>
  </div>
</div>`,
  };
  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email đã được gửi đến : ${email}`);
  } catch (error) {
    // throw new Error(`Lỗi khi gửi email:${error.message}`);
    throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
export default sendPasswordResetEmail;
