"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendPasswordResetEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const getTransporter = () => {
    return nodemailer_1.default.createTransport({
        host: process.env.EMAIL_HOST || 'sandbox.smtp.mailtrap.io',
        port: Number(process.env.EMAIL_PORT) || 2525,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });
};
const sendPasswordResetEmail = async (email, fullName, token) => {
    const htmlTemplate = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
      <h2 style="color: #333333;">Password Reset Request</h2>
      <p>Hello <strong>${fullName}</strong>,</p>
      <p>You requested a password reset. Use the 6-digit code below to reset your password:</p>
      <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; color: #2c3e50; margin: 20px 0; border-radius: 4px;">
        ${token}
      </div>
      <p style="color: #e74c3c;"><strong>Note:</strong> This code is valid for <strong>1 hour</strong>. If you did not request this, please ignore this email.</p>
      <br />
      <p>Best regards,<br />App Support Team</p>
    </div>
  `;
    const transporter = getTransporter();
    await transporter.sendMail({
        from: process.env.EMAIL_FROM || '"App Support" <no-reply@yourapp.com>',
        to: email,
        subject: 'Your Password Reset Token',
        html: htmlTemplate,
    });
};
exports.sendPasswordResetEmail = sendPasswordResetEmail;
//# sourceMappingURL=email.helper.js.map