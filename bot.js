#!/usr/bin/env node

/**
 * Android Bot Center - GitHub Bot
 * بوت شامل يعمل على GitHub ويفعل كل شيء
 */

const https = require('https');
const crypto = require('crypto');

// إعدادات البوت
const CONFIG = {
  GITHUB_TOKEN: process.env.GITHUB_TOKEN || 'your-token-here',
  WEBHOOK_SECRET: process.env.WEBHOOK_SECRET || 'your-secret-here',
  OWNER: 'driwxadil43-star',
  REPO: 'android-bot-center-web'
};

// ألوان الطباعة
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

/**
 * طلب HTTP إلى GitHub API
 */
function githubRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      port: 443,
      path: path,
      method: method,
      headers: {
        'Authorization': `token ${CONFIG.GITHUB_TOKEN}`,
        'User-Agent': 'Android-Bot-Center',
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            data: JSON.parse(data)
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: data
          });
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

/**
 * إنشاء Issue جديد
 */
async function createIssue(title, body, labels = []) {
  console.log(`${colors.blue}📝 إنشاء Issue: ${title}${colors.reset}`);
  
  const response = await githubRequest('POST', `/repos/${CONFIG.OWNER}/${CONFIG.REPO}/issues`, {
    title: title,
    body: body,
    labels: labels
  });

  if (response.status === 201) {
    console.log(`${colors.green}✅ تم إنشاء Issue #${response.data.number}${colors.reset}`);
    return response.data;
  } else {
    console.log(`${colors.red}❌ خطأ: ${response.data.message}${colors.reset}`);
    return null;
  }
}

/**
 * إغلاق Issue
 */
async function closeIssue(issueNumber) {
  console.log(`${colors.blue}🔒 إغلاق Issue #${issueNumber}${colors.reset}`);
  
  const response = await githubRequest('PATCH', `/repos/${CONFIG.OWNER}/${CONFIG.REPO}/issues/${issueNumber}`, {
    state: 'closed'
  });

  if (response.status === 200) {
    console.log(`${colors.green}✅ تم إغلاق Issue #${issueNumber}${colors.reset}`);
    return response.data;
  } else {
    console.log(`${colors.red}❌ خطأ: ${response.data.message}${colors.reset}`);
    return null;
  }
}

/**
 * إضافة تعليق على Issue
 */
async function addComment(issueNumber, comment) {
  console.log(`${colors.blue}💬 إضافة تعليق على Issue #${issueNumber}${colors.reset}`);
  
  const response = await githubRequest('POST', `/repos/${CONFIG.OWNER}/${CONFIG.REPO}/issues/${issueNumber}/comments`, {
    body: comment
  });

  if (response.status === 201) {
    console.log(`${colors.green}✅ تم إضافة التعليق${colors.reset}`);
    return response.data;
  } else {
    console.log(`${colors.red}❌ خطأ: ${response.data.message}${colors.reset}`);
    return null;
  }
}

/**
 * الرد على Issues تلقائياً
 */
async function handleIssueOpened(issue) {
  console.log(`${colors.yellow}🔔 Issue جديد: ${issue.title}${colors.reset}`);

  const welcomeMessage = `
👋 شكراً لفتح هذا الـ Issue!

**معلومات:**
- العنوان: ${issue.title}
- الرقم: #${issue.number}
- الحالة: ${issue.state}

سيتم الرد عليك قريباً! 🚀

---
*هذا الرد تلقائي من البوت* 🤖
`;

  await addComment(issue.number, welcomeMessage);
}

/**
 * معالجة Pull Requests
 */
async function handlePullRequest(pr) {
  console.log(`${colors.yellow}🔔 Pull Request جديد: ${pr.title}${colors.reset}`);

  const reviewMessage = `
👍 شكراً على المساهمة!

**معلومات PR:**
- العنوان: ${pr.title}
- الرقم: #${pr.number}
- الحالة: ${pr.state}

سيتم مراجعة الكود قريباً! ✅

---
*هذا الرد تلقائي من البوت* 🤖
`;

  await addComment(pr.number, reviewMessage);
}

/**
 * معالجة الأوامر من التعليقات
 */
async function handleCommentCommand(issue, comment) {
  const text = comment.body.toLowerCase();

  if (text.includes('@android-bot')) {
    console.log(`${colors.blue}⚙️ أمر من المستخدم: ${comment.body}${colors.reset}`);

    // أوامر مختلفة
    if (text.includes('close')) {
      await closeIssue(issue.number);
    } else if (text.includes('help')) {
      const helpMessage = `
🤖 **أوامر البوت:**

- \`@android-bot close\` - إغلاق الـ Issue
- \`@android-bot help\` - عرض الأوامر
- \`@android-bot status\` - حالة النظام

---
*بوت Android Bot Center* 🚀
`;
      await addComment(issue.number, helpMessage);
    } else if (text.includes('status')) {
      const statusMessage = `
✅ **حالة النظام:**

- الموقع: 🟢 يعمل بشكل طبيعي
- الـ API: 🟢 متصل
- البوت: 🟢 نشط

---
*آخر تحديث: ${new Date().toLocaleString('ar-SA')}*
`;
      await addComment(issue.number, statusMessage);
    }
  }
}

/**
 * معالجة Webhook من GitHub
 */
async function handleWebhook(payload) {
  console.log(`${colors.blue}📨 Webhook تم استقباله${colors.reset}`);

  // Issue تم فتحه
  if (payload.action === 'opened' && payload.issue) {
    await handleIssueOpened(payload.issue);
  }

  // Pull Request تم فتحه
  if (payload.action === 'opened' && payload.pull_request) {
    await handlePullRequest(payload.pull_request);
  }

  // تعليق جديد
  if (payload.action === 'created' && payload.comment && payload.issue) {
    await handleCommentCommand(payload.issue, payload.comment);
  }
}

/**
 * بدء خادم الـ Webhook
 */
function startWebhookServer() {
  const http = require('http');
  
  const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/webhook') {
      let body = '';
      
      req.on('data', chunk => body += chunk);
      req.on('end', async () => {
        try {
          const payload = JSON.parse(body);
          await handleWebhook(payload);
          
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true }));
        } catch (error) {
          console.error(`${colors.red}❌ خطأ: ${error.message}${colors.reset}`);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: error.message }));
        }
      });
    } else {
      res.writeHead(404);
      res.end();
    }
  });

  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => {
    console.log(`${colors.green}🚀 البوت يعمل على المنفذ ${PORT}${colors.reset}`);
    console.log(`${colors.yellow}📍 رابط الـ Webhook: http://localhost:${PORT}/webhook${colors.reset}`);
  });
}

/**
 * أوامر يدوية للاختبار
 */
async function runManualCommands() {
  console.log(`${colors.green}🤖 Android Bot Center - بدء البوت${colors.reset}\n`);

  // مثال: إنشاء Issue
  // await createIssue('اختبار البوت', 'هذا Issue تم إنشاؤه بواسطة البوت تلقائياً!', ['bug']);

  // مثال: إضافة تعليق
  // await addComment(1, 'تعليق تلقائي من البوت! 🤖');
}

/**
 * الدالة الرئيسية
 */
async function main() {
  console.log(`${colors.green}
╔════════════════════════════════════════╗
║   Android Bot Center - GitHub Bot      ║
║   بوت شامل يعمل على GitHub            ║
╚════════════════════════════════════════╝
${colors.reset}\n`);

  // بدء خادم الـ Webhook
  startWebhookServer();

  // تشغيل الأوامر اليدوية (اختياري)
  // await runManualCommands();
}

// بدء البوت
main().catch(error => {
  console.error(`${colors.red}❌ خطأ: ${error.message}${colors.reset}`);
  process.exit(1);
});

module.exports = {
  createIssue,
  closeIssue,
  addComment,
  handleWebhook
};
