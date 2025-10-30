// emailService.js
const nodemailer = require('nodemailer');
require('dotenv').config();

// تهيئة الناقل باستخدام بيانات الاعتماد من ملف .env
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD, // كلمة مرور التطبيق
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function sendEmail(mailOptions) {
  const senderOptions = {
      from: `منصة مهنتي تبوك <${process.env.EMAIL_USER}>`,
      ...mailOptions
  };

  try {
    const info = await transporter.sendMail(senderOptions);
    console.log(`[Email] رسالة مرسلة بنجاح: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error(`[Email Error] فشل إرسال البريد:`, error); 
    return false;
  }
}

module.exports = { sendEmail };