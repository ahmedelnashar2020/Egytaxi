const {chromium}=require('playwright');const fs=require('fs');
const posts=[
{id:'01',tag:'تصميم مواقع',title:'الويب سايت دلوقتي',hl:'مبقاش رفاهية',sub:'عمود أساسي للبيزنس بتاعك، أياً كان مجالك',items:[
['متجر إلكتروني لمنتجاتك','لو بتقدم منتج أو خدمة وعايز تبيع أونلاين.'],
['موقع تعريفي بيك أو بشركتك','يعرّف عملاءك بيك بشكل احترافي.'],
['تصاميم احترافية','بتشد عملائك من أول نظرة.'],
['سرعة تحميل عالية','العميل مبيستناش موقع بطيء.'],
['لكل المجالات','مهما كان نشاطك، عندنا الحل.']],cta:'كلمنا على واتساب وابدأ موقعك'},
{id:'02',tag:'متاجر إلكترونية',title:'متجرك يبيع',hl:'وإنت نايم',sub:'كل اللي محتاجه عشان تبدأ تبيع أونلاين',items:[
['إضافة طرق الدفع اللي محتاجها','عشان العميل يدفع بالطريقة اللي تريحه.'],
['سرعة تحميل عالية','تجربة شراء سلسة من غير تعطيل.'],
['تصميم احترافي لمتجرك','يخلي منتجاتك أحلى وأوضح.'],
['لوحة تحكم بسيطة','تدير متجرك بنفسك بكل سهولة.'],
['دعم فني مستمر','لأي تعديل أو استفسار، إحنا معاك.']],cta:'اعرف التفاصيل على واتساب'},
{id:'03',tag:'عرض برمجلي',title:'مع برمجلي هتاخد',hl:'أكتر من موقع',sub:'مميزات مع كل موقع بنصممه لك',items:[
['استضافة مجانية لمدة سنة','من غير تكلفة إضافية في السنة الأولى.'],
['دومين مجاني لمدة سنة','اسم موقعك الخاص عليك.'],
['دعم فني بشكل مستمر','لو عندك أي تعديل أو استفسار.'],
['لوحة تحكم بسيطة','تدير موقعك بكل سهولة.'],
['تصاميم احترافية وسرعة عالية','موقع يشد عملاءك ويفتح بسرعة.']],cta:'تواصل معنا على واتساب دلوقتي'}
];
const html=p=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:C;font-weight:500;src:url(fonts/cairo-arabic-500-normal.woff2)}
@font-face{font-family:C;font-weight:700;src:url(fonts/cairo-arabic-700-normal.woff2)}
@font-face{font-family:C;font-weight:900;src:url(fonts/cairo-arabic-900-normal.woff2)}
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0B1220;--card:#141E33;--acc:#2EE6A6;--mut:#9FB0CC}
html{overflow:hidden}body{width:1080px;height:1350px;background:var(--bg);font-family:C,sans-serif;color:#fff;position:relative;overflow:hidden}
.glow{position:absolute;inset:0;background:radial-gradient(circle at 0 0,rgba(46,230,166,.2),transparent 50%)}
.bar{position:absolute;top:0;left:0;right:0;height:14px;background:var(--acc)}
.wrap{position:absolute;inset:14px 0 0;padding:56px 72px}
.top{display:flex;align-items:center;justify-content:space-between;direction:rtl}
.logo{display:flex;align-items:center;gap:16px}
.mark{width:68px;height:68px;border-radius:18px;background:var(--acc);color:var(--bg);display:flex;align-items:center;justify-content:center;font-family:'DejaVu Sans Mono',monospace;font-weight:900;font-size:30px;direction:ltr}
.name{font-size:48px;font-weight:900}
.tag{font-size:24px;font-weight:700;color:var(--acc);border:2px solid var(--acc);padding:2px 22px 6px;border-radius:30px}
h1{margin-top:36px;font-size:72px;line-height:1.3;font-weight:900}
h1 span{display:inline-block;background:var(--acc);color:var(--bg);padding:0 22px 6px;border-radius:14px;margin-top:6px}
.sub{margin-top:16px;font-size:32px;color:var(--mut);font-weight:500}
.list{margin-top:28px;display:flex;flex-direction:column;gap:12px}
.item{display:flex;gap:26px;align-items:center;background:var(--card);border-right:10px solid var(--acc);border-radius:16px;padding:10px 28px 14px}
.n{font-size:56px;font-weight:900;color:var(--acc);min-width:50px;text-align:center}
.t{font-size:34px;font-weight:700;line-height:1.35}.d{font-size:25px;color:var(--mut);font-weight:500;line-height:1.4}
.cta{position:absolute;left:72px;right:72px;bottom:40px;display:flex;align-items:center;justify-content:space-between;background:var(--acc);color:var(--bg);border-radius:20px;padding:12px 34px 18px;font-size:34px;font-weight:900}
.cta small{font-size:24px;font-weight:700;direction:ltr}
</style></head><body><div class="bar"></div><div class="glow"></div><div class="wrap">
<div class="top"><div class="logo">${fs.existsSync("logo.png")?'<img src="logo.png" style="height:84px">':''}<div class="name">برمجلي</div></div><div class="tag">${p.tag}</div></div>
<h1>${p.title}<br><span>${p.hl}</span></h1><div class="sub">${p.sub}</div>
<div class="list">${p.items.map((x,i)=>`<div class="item"><div class="n">${'١٢٣٤٥'[i]}</div><div><div class="t">${x[0]}</div><div class="d">${x[1]}</div></div></div>`).join('')}</div>
</div><div class="cta"><span>${p.cta}</span><small>WhatsApp 💬</small></div></body></html>`;
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(const p of posts){fs.writeFileSync(`post-${p.id}.html`,html(p));await pg.goto('file://'+process.cwd()+`/post-${p.id}.html`);await pg.waitForTimeout(300);await pg.screenshot({path:`post-${p.id}.png`})}
await b.close()})()
