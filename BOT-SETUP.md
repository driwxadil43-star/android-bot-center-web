# 🤖 إعداد بوت GitHub الشامل

## مقدمة

هذا البوت يعمل على GitHub ويفعل كل شيء تطلبه:

✅ يرد على Issues تلقائياً  
✅ يرد على Pull Requests  
✅ يتحكم بـ Issues والتعليقات  
✅ ينفذ أوامر من التعليقات  
✅ يعرض حالة النظام  

---

## 📋 المتطلبات

- Node.js 14+
- حساب GitHub
- Token من GitHub
- Webhook على المستودع

---

## 🚀 خطوات الإعداد

### 1️⃣ إنشاء GitHub Token

1. اذهب إلى: https://github.com/settings/tokens
2. اضغط "Generate new token"
3. اختر الصلاحيات:
   - `repo` - التحكم بالمستودعات
   - `issues` - التحكم بـ Issues
   - `pull_requests` - التحكم بـ PRs
4. انسخ التوكن (لن تراه مرة أخرى!)

### 2️⃣ إعداد Webhook

1. اذهب إلى مستودعك على GitHub
2. Settings → Webhooks → Add webhook
3. ملء البيانات:
   - **Payload URL**: `https://your-domain.com/webhook`
   - **Content type**: `application/json`
   - **Secret**: اختر كلمة سرية قوية
4. اختر الأحداث:
   - Issues
   - Pull requests
   - Issue comments
5. اضغط "Add webhook"

### 3️⃣ تثبيت البوت محلياً

```bash
# استنساخ المستودع
git clone https://github.com/driwxadil43-star/android-bot-center-web.git
cd android-bot-center-web

# تثبيت المكتبات
npm install

# إعداد المتغيرات البيئية
export GITHUB_TOKEN="your-token-here"
export WEBHOOK_SECRET="your-secret-here"

# تشغيل البوت
npm start
```

### 4️⃣ نشر البوت على الإنترنت

#### الخيار 1: Heroku (مجاني)

```bash
# تثبيت Heroku CLI
npm install -g heroku

# تسجيل الدخول
heroku login

# إنشاء تطبيق
heroku create android-bot-center

# إضافة المتغيرات البيئية
heroku config:set GITHUB_TOKEN="your-token"
heroku config:set WEBHOOK_SECRET="your-secret"

# نشر البوت
git push heroku main
```

#### الخيار 2: Railway (مجاني)

1. اذهب إلى: https://railway.app
2. اضغط "New Project"
3. اختر "Deploy from GitHub"
4. اختر المستودع
5. أضف المتغيرات البيئية
6. اضغط "Deploy"

#### الخيار 3: Replit (مجاني)

1. اذهب إلى: https://replit.com
2. اضغط "Create"
3. اختر "Import from GitHub"
4. اختر المستودع
5. أضف المتغيرات البيئية
6. اضغط "Run"

---

## 📝 أمثلة الاستخدام

### مثال 1: الرد التلقائي على Issues

عندما يفتح شخص Issue جديد، البوت يرد تلقائياً:

```
👋 شكراً لفتح هذا الـ Issue!

**معلومات:**
- العنوان: [عنوان الـ Issue]
- الرقم: #123
- الحالة: open

سيتم الرد عليك قريباً! 🚀
```

### مثال 2: الأوامر من التعليقات

اكتب في التعليق:

```
@android-bot help
```

البوت سيرد بقائمة الأوامر:

```
🤖 **أوامر البوت:**

- `@android-bot close` - إغلاق الـ Issue
- `@android-bot help` - عرض الأوامر
- `@android-bot status` - حالة النظام
```

### مثال 3: إغلاق Issue

اكتب:

```
@android-bot close
```

البوت سيغلق الـ Issue تلقائياً.

---

## 🔧 تخصيص البوت

### تغيير الرسائل

عدّل الملفات في `bot.js`:

```javascript
const welcomeMessage = `
👋 شكراً لفتح هذا الـ Issue!
// عدّل الرسالة هنا
`;
```

### إضافة أوامر جديدة

أضف في دالة `handleCommentCommand`:

```javascript
if (text.includes('your-command')) {
  // افعل شيء
  await addComment(issue.number, 'response');
}
```

### تغيير الملصقات (Labels)

عدّل في `handleIssueOpened`:

```javascript
await createIssue(title, body, ['bug', 'enhancement']);
```

---

## 🐛 استكشاف الأخطاء

### المشكلة: البوت لا يرد

**الحل:**
1. تحقق من Token صحيح
2. تحقق من Webhook مفعّل
3. تحقق من الصلاحيات

### المشكلة: خطأ في الاتصال

**الحل:**
1. تحقق من الإنترنت
2. تحقق من عنوان الـ URL
3. شغّل البوت مرة أخرى

### المشكلة: البوت يرد بطيء

**الحل:**
1. استخدم خادم أسرع
2. قلل عدد الطلبات
3. استخدم Cache

---

## 📊 المتغيرات البيئية

| المتغير | الوصف | مثال |
|--------|-------|------|
| `GITHUB_TOKEN` | توكن GitHub | `ghp_xxxx...` |
| `WEBHOOK_SECRET` | سر الـ Webhook | `my-secret-123` |
| `PORT` | المنفذ | `3000` |

---

## 🔐 الأمان

⚠️ **تحذيرات مهمة:**

1. **لا تشارك التوكن** - احفظه في متغيرات البيئة فقط
2. **استخدم سر قوي** - للـ Webhook
3. **استخدم HTTPS** - دائماً
4. **راقب الصلاحيات** - أعط الحد الأدنى فقط

---

## 📞 الدعم

للمساعدة:
1. تحقق من الأخطاء في الـ Logs
2. اقرأ التوثيق الرسمية
3. اطلب مساعدة في Issues

---

## 📜 الترخيص

MIT License - استخدم بحرية!

---

**استمتع ببوتك! 🚀**
