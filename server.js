// server.js
const express = require('express');
const { sendEmail } = require('./emailService');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); 
app.use(express.static(__dirname)); 

// ------------------------------------------------------------------
// 1. مسار تسجيل مستخدم جديد (Register)
// ------------------------------------------------------------------
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  
  // *** يجب إضافة منطق التحقق من قاعدة البيانات والحفظ هنا ***
  const registrationSuccess = true; 

  if (registrationSuccess) {
    const mailOptions = {
      to: email, 
      subject: 'تأكيد التسجيل في منصة مهنتي تبوك!',
      html: `<div dir="rtl"><p>مرحباً ${name}، تم تسجيلك بنجاح. يمكنك الآن البدء في استخدام المنصة.</p></div>`,
    };

    const emailSent = await sendEmail(mailOptions);
    
    if (emailSent) {
      return res.status(201).json({ message: 'تم التسجيل بنجاح! يرجى تفقد بريدك لتأكيد الحساب.' });
    } else {
      // إرسال استجابة نجاح التسجيل حتى لو فشل الإيميل (مع رسالة تحذير)
      return res.status(201).json({ message: 'تم التسجيل، ولكن فشل إرسال إيميل التأكيد.' });
    }
  } else {
    return res.status(400).json({ error: 'فشل إنشاء الحساب.' });
  }
});


// ------------------------------------------------------------------
// 2. مسار "نسيت كلمة السر" (Forgot Password)
// ------------------------------------------------------------------
app.post('/api/auth/forgot-password', async (req, res) => {
  const { email } = req.body;
  
  // *** يجب إضافة منطق البحث عن الإيميل في قاعدة البيانات هنا ***
  const userFound = true; 
  // هذا الكود يتم إنشاؤه عشوائياً في تطبيق حقيقي (مؤقتاً 123456)
  const verificationCode = '123456'; 

  if (userFound) {
    const mailOptions = {
      to: email, 
      subject: 'كود استعادة كلمة المرور',
      html: `
          <div dir="rtl">
              <p>مرحباً،</p>
              <p>كود التحقق الخاص بك هو:</p>
              <div style="text-align: center; margin: 20px 0;">
                  <strong style="font-size: 24px; color: #2563eb;">${verificationCode}</strong>
              </div>
              <p>استخدم هذا الكود لإكمال عملية استعادة كلمة المرور.</p>
          </div>
      `,
    };

    const emailSent = await sendEmail(mailOptions);
    
    if (emailSent) {
        // نُرسل الكود هنا لسهولة الاختبار، لكن لا يُفضل في بيئة الإنتاج
        return res.json({ 
            message: 'تم إرسال كود التحقق إلى بريدك الإلكتروني. يرجى التحقق من الرسائل الواردة.',
            code: verificationCode 
        }); 
    } else {
        return res.status(500).json({ error: 'فشل إرسال كود التحقق. يرجى مراجعة الخادم.' });
    }
  } else {
    return res.status(404).json({ error: 'لم يتم العثور على حساب بهذا البريد.' });
  }
});


// ------------------------------------------------------------------
// 3. مسار "تغيير كلمة المرور" (Reset Password)
// ------------------------------------------------------------------
app.post('/api/auth/reset-password', (req, res) => {
    // هذا المسار غير مُفعّل حتى الآن في ملف auth.js ولكنه أساسي
    const { email, newPassword } = req.body;

    // *** منطق التحقق من صحة الكود المُدخل وتغيير كلمة المرور في قاعدة البيانات ***
    
    // إذا نجح التغيير
    // return res.json({ message: 'تم تغيير كلمة المرور بنجاح.' });

    // إذا فشل (مثال: الكود غير صحيح)
    // return res.status(400).json({ error: 'كود التحقق غير صحيح أو انتهت صلاحيته.' });
    
    // رد مؤقت للاختبار
    return res.json({ message: 'تم تغيير كلمة المرور بنجاح. سيتم تطبيق المنطق في مراحل لاحقة.' });
});


// ------------------------------------------------------------------
// 4. مسار "تواصل معنا" (Contact Us)
// ------------------------------------------------------------------
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  const mailOptions = {
    to: process.env.ADMIN_EMAIL, // إلى muosab2008@gmail.com
    subject: `رسالة تواصل جديدة: ${subject}`,
    html: `
        <div dir="rtl">
            <h3>رسالة جديدة من الموقع</h3>
            <p><strong>الاسم:</strong> ${name}</p>
            <p><strong>البريد الإلكتروني:</strong> ${email}</p>
            <p><strong>الرسالة:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
        </div>
    `,
  };

  const emailSent = await sendEmail(mailOptions);

  if (emailSent) {
    return res.json({ message: 'تم إرسال رسالتك بنجاح.' }); 
  } else {
    return res.status(500).json({ error: 'حدث خطأ أثناء إرسال الرسالة.' });
  }
});


// تشغيل الخادم
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});