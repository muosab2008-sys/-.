# 📧 دليل إعداد البريد الإلكتروني لمنصة مهنتي تبوك

## 🎯 نظرة عامة

هذا الدليل يشرح كيفية إعداد البريد الإلكتروني لإرسال رسائل استعادة كلمة المرور ورسائل التواصل في منصة مهنتي تبوك.

---

## 📋 المتطلبات

- حساب Gmail (أو أي خدمة بريد إلكتروني أخرى)
- Node.js مثبت على جهازك
- الوصول إلى إعدادات حساب Google الخاص بك

---

## 🔧 الطريقة 1: استخدام Gmail (موصى بها)

### الخطوة 1: تفعيل المصادقة الثنائية (2FA)

1. اذهب إلى [حساب Google الخاص بك](https://myaccount.google.com/)
2. اختر **الأمان** من القائمة الجانبية
3. ابحث عن **التحقق بخطوتين** وقم بتفعيله
4. اتبع التعليمات لإكمال الإعداد

### الخطوة 2: إنشاء كلمة مرور التطبيق (App Password)

1. بعد تفعيل المصادقة الثنائية، ارجع إلى صفحة **الأمان**
2. ابحث عن **كلمات مرور التطبيقات** (App Passwords)
3. اختر **التطبيق**: اختر "بريد"
4. اختر **الجهاز**: اختر "كمبيوتر Windows" أو أي خيار آخر
5. اضغط على **إنشاء**
6. **انسخ كلمة المرور المكونة من 16 حرفاً** (ستظهر مرة واحدة فقط!)

### الخطوة 3: إعداد ملف .env

1. انسخ ملف `.env.example` وأعد تسميته إلى `.env`:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

2. افتح ملف `.env` وعدّل القيم التالية:
   \`\`\`env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ADMIN_EMAIL=your-email@gmail.com
   \`\`\`

   **مثال:**
   \`\`\`env
   EMAIL_USER=mihnati.tabuk@gmail.com
   EMAIL_PASSWORD=abcd efgh ijkl mnop
   ADMIN_EMAIL=admin@mihnati-tabuk.com
   \`\`\`

### الخطوة 4: اختبار الإعداد

1. شغّل الخادم:
   \`\`\`bash
   node server.js
   \`\`\`

2. جرّب ميزة "نسيت كلمة المرور" من الموقع
3. تحقق من بريدك الإلكتروني - يجب أن تصلك رسالة تحتوي على كود التحقق

---

## 🔧 الطريقة 2: استخدام خدمات بريد إلكتروني أخرى

### Outlook / Hotmail

\`\`\`javascript
const transporter = nodemailer.createTransport({
  service: "hotmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})
\`\`\`

### Yahoo Mail

\`\`\`javascript
const transporter = nodemailer.createTransport({
  service: "yahoo",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})
\`\`\`

### خادم SMTP مخصص

\`\`\`javascript
const transporter = nodemailer.createTransport({
  host: "smtp.example.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})
\`\`\`

---

## 🧪 اختبار البريد الإلكتروني

### اختبار سريع باستخدام cURL

\`\`\`bash
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
\`\`\`

### اختبار من المتصفح

1. افتح صفحة تسجيل الدخول
2. اضغط على "نسيت كلمة المرور؟"
3. أدخل بريدك الإلكتروني المسجل
4. تحقق من بريدك الإلكتروني

---

## ❗ حل المشاكل الشائعة

### المشكلة: "Invalid login: 535-5.7.8 Username and Password not accepted"

**الحل:**
- تأكد من تفعيل المصادقة الثنائية (2FA)
- استخدم كلمة مرور التطبيق (App Password) وليس كلمة المرور العادية
- تحقق من عدم وجود مسافات إضافية في ملف .env

### المشكلة: "self signed certificate in certificate chain"

**الحل:**
\`\`\`javascript
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false
  }
})
\`\`\`

### المشكلة: البريد يذهب إلى مجلد الرسائل غير المرغوب فيها (Spam)

**الحل:**
- استخدم نطاق بريد إلكتروني مخصص (custom domain)
- أضف سجلات SPF و DKIM لنطاقك
- تجنب الكلمات التي تثير فلاتر الرسائل غير المرغوب فيها

### المشكلة: "Connection timeout"

**الحل:**
- تحقق من اتصالك بالإنترنت
- تأكد من أن جدار الحماية لا يحجب المنفذ 587 أو 465
- جرّب استخدام منفذ مختلف

---

## 🔒 نصائح أمنية مهمة

1. **لا تشارك ملف .env أبداً** - أضفه إلى `.gitignore`
2. **استخدم كلمات مرور قوية** للحسابات
3. **غيّر JWT_SECRET** في بيئة الإنتاج
4. **لا تستخدم كلمة المرور العادية** - استخدم App Password فقط
5. **راقب سجلات الخادم** للكشف عن أي نشاط مشبوه

---

## 📚 موارد إضافية

- [Nodemailer Documentation](https://nodemailer.com/)
- [Gmail App Passwords Guide](https://support.google.com/accounts/answer/185833)
- [SMTP Settings for Popular Email Services](https://www.arclab.com/en/kb/email/list-of-smtp-and-pop3-servers-mailserver-list.html)

---

## 💡 ملاحظات

- في بيئة التطوير، يتم إرجاع كود التحقق في الاستجابة للتسهيل
- في بيئة الإنتاج، يجب حذف هذه الميزة لأسباب أمنية
- تأكد من تحديث `NODE_ENV=production` عند النشر

---

## 📞 الدعم

إذا واجهت أي مشاكل، يرجى:
1. التحقق من سجلات الخادم (console logs)
2. مراجعة هذا الدليل مرة أخرى
3. البحث عن رسالة الخطأ في Google
4. التواصل مع فريق الدعم الفني

---

**تم إعداد هذا الدليل بواسطة فريق مهنتي تبوك** 🎓
