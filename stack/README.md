# NOOR — تشغيل المنظومة على جهازك

## قبل ما تبدأ
- Docker Desktop (مجاني للاستخدام الشخصي) — ويندوز أو ماك.
- ذاكرة 16 جيجا مستحسنة. موديل 7B بيشتغل على 8 جيجا بس ببطء.
- كارت شاشة مش شرط للتشغيل. بيسرّع ComfyUI لو موجود.

## الخطوات
1. نزّل المشروع وفك الضغط.
2. افتح الترمنال في فولدر `stack`.
3. `docker compose up -d ollama`
4. `docker exec -it ollama ollama pull qwen3` (أو `llama3` أو `gemma3`)
5. `docker compose up -d`
6. افتح `http://localhost:3000`

## المنافذ
| الخدمة | العنوان |
| --- | --- |
| Open WebUI | http://localhost:3000 |
| n8n | http://localhost:5678 |
| Ollama API | http://localhost:11434 |

## إضافة الباقي (اختياري)
- **ComfyUI** (صور/فيديو): مالوش صورة Docker رسمية — اتبع خطوات التثبيت في https://github.com/Comfy-Org/ComfyUI
- **VoiceStudio** (صوت): https://github.com/debpalash/VoiceStudio
- **Firecrawl**: يحتاج مفتاح API مجاني أو تشغيل نسخة self-host من مستودده.
- **Dify**: عنده ملف docker خاص بيه في مستودده، أضفه كـ compose منفصل.

## ملاحظات
- كل الخدمات بتشتغل محليًا على جهازك. مفيش بيانات بتطلع بره.
- n8n و Dify و Open WebUI رخصتهم مش رخص OSI قياسية (GitHub بيعرضها Other). راجع الرخصة قبل أي استخدام تجاري.
- الملف ده لم يُختبر على جهاز فيه Docker — اتبنى من صور Docker الرسمية الموثقة لكل مشروع.
