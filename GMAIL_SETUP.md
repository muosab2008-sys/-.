# دليل إعداد Gmail لإرسال البريد الإلكتروني

## الخطوات المطلوبة لإعداد Gmail

### 1. تفعيل التحقق بخطوتين (2FA)

قبل إنشاء App Password، يجب تفعيل التحقق بخطوتين:

1. اذهب إلى [حساب Google](https://myaccount.google.com/)
2. اختر **الأمان** من القائمة الجانبية
3. ابحث عن **التحقق بخطوتين**
4. اضغط على **البدء** واتبع التعليمات

### 2. إنشاء App Password

بعد تفعيل التحقق بخطوتين:

1. ارجع إلى صفحة **الأمان**
2. ابحث عن **كلمات مرور التطبيقات** (App Passwords)
3. اضغط عليها (قد تحتاج لإدخال كلمة المرور مرة أخرى)
4. اختر **التطبيق**: اختر "بريد"
5. اختر **الجهاز**: اختر "كمبيوتر Windows" أو أي خيار آخر
6. اضغط على **إنشاء**
7. **انسخ كلمة المرور المكونة من 16 حرف** (ستظهر مرة واحدة فقط)

### 3. إعداد ملف .env

أنشئ ملف `.env` في المجلد الرئيسي للمشروع وأضف:

\`\`\`env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=your-email@gmail.com
JWT_SECRET=mihnati-tabuk-secret-key-2025
NODE_ENV=development
PORT=3000
\`\`\`

**ملاحظات مهمة:**
- استبدل `your-email@gmail.com` ببريدك الإلكتروني الفعلي
- استبدل `xxxx xxxx xxxx xxxx` بكلمة مرور التطبيق التي نسختها (يمكنك إزالة المسافات)
- `ADMIN_EMAIL` هو البريد الذي سيستقبل رسائل التواصل من الموقع

### 4. تشغيل الخادم

\`\`\`bash
npm install
node server.js
\`\`\`

### 5. اختبار النظام

1. افتح الموقع في المتصفح
2. اضغط على "نسيت كلمة السر"
3. أدخل بريدك الإلكتروني
4. يجب أن تصلك رسالة تحتوي على كود التحقق

## حل المشاكل الشائعة

### المشكلة: "Invalid login credentials"

**الحل:**
- تأكد من تفعيل التحقق بخطوتين
- تأكد من استخدام App Password وليس كلمة المرور العادية
- تأكد من نسخ App Password بشكل صحيح (بدون مسافات إضافية)

### المشكلة: "Less secure app access"

**الحل:**
- لا تستخدم "السماح للتطبيقات الأقل أماناً" - هذا الخيار قديم
- استخدم App Password بدلاً من ذلك

### المشكلة: الرسالة لا تصل

**الحل:**
- تحقق من مجلد الرسائل غير المرغوب فيها (Spam)
- تأكد من أن البريد الإلكتروني المدخل صحيح
- تحقق من سجلات الخادم (console) للأخطاء

## استخدام خدمة بريد أخرى (اختياري)

إذا كنت تريد استخدام خدمة بريد أخرى غير Gmail:

### Outlook/Hotmail

\`\`\`javascript
const transporter = nodemailer.createTransport({
  service: 'hotmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
\`\`\`

### Yahoo

\`\`\`javascript
const transporter = nodemailer.createTransport({
  service: 'yahoo',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
\`\`\`

### SMTP مخصص

\`\`\`javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
\`\`\`

## الدعم

إذا واجهت أي مشاكل، تحقق من:
1. ملف `.env` موجود في المجلد الرئيسي
2. جميع المتغيرات مكتوبة بشكل صحيح
3. لا توجد مسافات إضافية في القيم
4. الخادم يعمل بدون أخطاء في console
