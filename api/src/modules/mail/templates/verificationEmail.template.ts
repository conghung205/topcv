export const verificationEmailTemplate = (verifyUrl: string): string => {
  return `
    <div style="font-family: Arial, sans-serif; padding: 24px;">
      <h1 style="color: #15b75d;">TopCV</h1>

      <h2>Xác minh địa chỉ email</h2>

      <p>Cảm ơn bạn đã đăng ký tài khoản tại TopCV.</p>
      <p>Vui lòng nhấn vào nút bên dưới để xác minh tài khoản.</p>

      <a href="${verifyUrl}"
         style="display: inline-block; background: #15b75d; color: white; padding: 4px 16px; border-radius: 8px; text-decoration: none;">
        Xác minh email
      </a>

      <p>Liên kết có hiệu lực trong 30 phút.</p>
      <p>Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.</p>
    </div>
  `;
};
