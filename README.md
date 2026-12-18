# أرقامي · My Numbers

لعبة تعليمية ثنائية اللغة (عربي / إنجليزي) للأطفال لتعلم **الأرقام (0–9)**، **الحروف (أ–ي و A–Z)**، **الألوان**، **الأشكال**، و**وسائل النقل** مع نطق صوتي وتناوب أسئلة بأسماء الأطفال وإعدادات مخصصة.

## تحميل التطبيق بصيغة Android APK (بدون حاسوب ولا Android Studio)

المشروع مجهّز الآن بـ **Capacitor** ونطق صوتي أصلي للهاتف (`@capacitor-community/text-to-speech`) وملف بناء تلقائي:
- `.github/workflows/build-android.yml` — يبني ملف **`arqami-android.apk`** تلقائياً داخل GitHub مع كل رفع (`push`) وينشره مباشرة في صفحة **Releases**.
- `capacitor.config.json` — إعدادات تطبيق الأندرويد (`أرقامي`).
- `scripts/configure-android.mjs` — يضبط اسم التطبيق بالعربية، صلاحية النطق الصوتي لأندرويد 11+، وأيقونات التطبيق.

### كيف تنزّل ملف الـ APK على هاتفك؟
1. ارفع هذه التحديثات إلى مستودع GitHub.
2. افتح تبويب **Actions** وانتظر حتى ينتهي تشغيل **Build Android APK** (حوالي 3–5 دقائق في المرة الأولى).
3. ادخل إلى صفحة **Releases** في المستودع من هاتفك الأندرويد وحمّل ملف **`arqami-android.apk`** مباشرة، ثم اضغط عليه للتثبيت.

> **ملاحظة:** إذا لم يظهر زر التنزيل في المرة الأولى، تأكد في إعدادات المستودع من **Settings → Actions → General → Workflow permissions** أن خيار **Read and write permissions** مفعّل.

## نسخة الويب (GitHub Pages)
يبقى ملف `.github/workflows/deploy.yml` متوفراً إذا أردت تشغيل اللعبة أيضاً على المتصفح أو iPhone:
- من **Settings → Pages → Source** اختر **GitHub Actions**.
- على iPhone افتح الرابط بـ Safari ثم **مشاركة ← إضافة إلى الشاشة الرئيسية**.

## التطوير المحلي

```bash
npm install --legacy-peer-deps
npm run dev
npm run build
npm run cap:sync
```
