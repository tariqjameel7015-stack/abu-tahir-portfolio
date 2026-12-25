# ابوطاہر محمد نادر خان طاہر — ویب سائٹ (Free Plan)

یہ ویب سائٹ **Astro** سے بنی ہے۔ Astro اس لیے چنا گیا کہ یہ تیز ہے، مواد سادہ Markdown فائلوں میں رہتا ہے، اور GitHub میں فائل شامل ہوتے ہی Vercel خود سائٹ اپ ڈیٹ کر دیتا ہے۔ ہوسٹنگ کا خرچہ نہیں، WordPress کی ضرورت نہیں۔

## نظام کیسے چلتا ہے

- `src/content/columns/` — ہر کالم کی ایک Markdown فائل
- `src/content/articles/` — تحقیقی مضامین
- `src/content/books/` — تصانیف
- `src/data/site.json` — نام، تعارف، ای میل، سوشل لنکس وغیرہ
- `/admin` — Decap CMS انتظامی پینل (GitHub لاگ اِن)
- پینل میں Publish دبانے سے GitHub میں فائل بنتی ہے اور Vercel سائٹ اپ ڈیٹ کر دیتا ہے

## مقامی طور پر چلانا

```bash
npm install
npm run dev
```

پھر براؤزر میں `http://localhost:4321` کھولیں۔ ایڈمن پینل مقامی جانچ کے لیے الگ ٹرمینل میں:

```bash
npx decap-server
```

اور `http://localhost:4321/admin/` کھولیں۔

## اہم باتیں

- نمونہ مواد (نمونہ لکھا ہوا) صرف جانچ کے لیے ہے۔ لائیو کرنے سے پہلے حذف کر کے اصل مواد شامل کریں۔
- پاس ورڈ یا کلید کبھی چیٹ یا کوڈ میں نہ لکھیں۔ GitHub کلیدیں صرف Vercel کی Environment Variables میں ڈالیں۔
- مکمل مرحلہ وار رہنمائی: `abu-tahir-free-plan-guide.md`
