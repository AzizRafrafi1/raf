// Languages of the site. French is written in the page itself; English and Tunisian Darija (Arabic script) live here.
// The choice comes from ?lang=en|ar|fr, then from the last choice on this device. Default: French.
(() => {
  const D = {
    en: {
      "meta.title": "Rafa Edits | Reels, ads and motion design",
      "meta.desc": "Reels, product ads and motion design for coaches, shops and brands. Before/after and real projects to watch.",
      "lang.label": "Language",
      "role": "Pro production & editing",
      "brand.aria": "Rafa Edits, back to top",
      "nav.cmp": "Before / After", "nav.work": "Work", "nav.offers": "Offers", "nav.contact": "Contact",
      "hero.aria": "You have 2 seconds to stop the scroll.",
      "hero.l1": "YOU HAVE", "hero.l2": "2 SECONDS", "hero.l3": "TO STOP", "hero.l4": "THE SCROLL.",
      "hero.lead": "Reels, product ads and motion design for coaches, shops and brands.",
      "hero.cta1": "Watch the showreel", "hero.cta2": "10 free seconds",
      "names.aria": "Portfolio projects",
      "reel.h2": "35 SECONDS.<br>7 STYLES.", "reel.body": "The fastest way to see what I do. Turn the sound on.",
      "reel.off": "Sound: off", "reel.on": "Sound: on", "cursor.sound": "SOUND",
      "stats.videos": "videos in this portfolio", "stats.styles": "different styles", "stats.langs": "languages: Darija, Arabic, French, English",
      "stats.followers": "followers across 9 pages in this portfolio",
      "cmp.tag": "Before / After", "cmp.h2": "DRAG THE BAR.", "cmp.body": "Left, the original video. Right, the edit. Same moment, same voice.",
      "cmp.before": "BEFORE", "cmp.after": "AFTER", "cmp.range": "Compare before and after", "cmp.tabs": "Choose a project", "cmp.podcast": "Podcast",
      "style.for": "For:", "style.swipe": "Swipe ›", "style.n": "STYLE",
      "style.1.txt": "A bright glass world with floating cards and word-by-word subtitles. The face stays at the centre.", "style.1.who": "Coaches, experts, e-commerce",
      "style.2.txt": "A magazine in motion, with italic serif type, giant words and objects that rise into the frame.", "style.2.who": "Podcasts, business, personal brand",
      "style.3.txt": "A dark studio and a single accent colour. Every product feature shows on screen.", "style.3.who": "Phones, gadgets, tech shops",
      "style.4.txt": "Big words planted in the sky and on the walls, behind the people. Made for land and homes.", "style.4.who": "Real estate, land, agencies",
      "style.5.txt": "The garment worn, the set that changes, and the brand arriving at the end.", "style.5.who": "Fashion and clothing brands",
      "style.6.name": "SPONSORED AD", "style.6.txt": "The person big on screen, the offer and prices on screen. The video leads straight to the booking.", "style.6.who": "Agencies, services, shops",
      "style.7.txt": "The best moments of a long episode, framed on whoever is talking.", "style.7.who": "Podcasts and interviews",
      "work.tag": "Work", "work.h2": "ALL THE WORK.", "work.body": "Sorted by sector. Under each video: the starting point, the edit and what was delivered.",
      "work.chips": "Filter by sector", "work.more": "See all projects", "work.all": "All", "work.watch": "▶ WATCH", "work.plusBefore": " + BEFORE",
      "work.podcast": "Podcast in 6 shorts", "work.shorts": "The 6 shorts", "work.watchAria": "Watch", "cursor.watch": "WATCH",
      "case.challenge": "The challenge", "case.work": "The edit", "case.result": "The result",
      "method.tag": "Method", "method.h2": "HOW IT WORKS.",
      "method.1.h": "Brief", "method.1.p": "You send me your video, your goal and your page. A phone is enough to film.",
      "method.2.h": "Hook and structure", "method.2.p": "I pick the best opening and the style that fits your brand.",
      "method.3.h": "Editing", "method.3.p": "Clean voice, subtitles, motion design, sounds and music.",
      "method.4.h": "Delivery", "method.4.p": "You get the file ready to post, you send your notes, I fix them.",
      "tools.tag": "Software",
      "avis.tag": "Reviews", "avis.h2": "IN THEIR WORDS.", "avis.body": "Voice notes clients sent me on WhatsApp after delivery. Tap to listen.",
      "avis.play": "Listen", "avis.pause": "Pause", "avis.seek": "Position",
      "tool.Montage et son": "Editing and sound", "tool.Motion design et effets": "Motion design and effects",
      "tool.Miniatures et retouches": "Thumbnails and retouching", "tool.Logos et éléments vectoriels": "Logos and vector graphics",
      "offers.tag": "Offers", "offers.h2": "CHOOSE YOUR FORMAT.", "offers.price": "Price on request", "offers.choose": "Choose",
      "offers.msg": "Hi! I'm interested in the {name} offer.",
      "offer.pub.for": "E-commerce", "offer.pub.name": "AD THAT SELLS", "offer.pub.items": ["1 product ad up to 60 s", "3 different openings to test", "Benefits shown as proof", "A clear call to order"],
      "offer.reel-test.for": "To try", "offer.reel-test.name": "TEST REEL", "offer.reel-test.items": ["1 reel up to 60 s", "Clean voice and subtitles", "Motion design, sounds and music", "End card with your page"],
      "offer.presence.for": "Coaches and shops", "offer.presence.name": "PRESENCE", "offer.presence.items": ["4 reels a month", "One fixed style for your brand", "Videos people recognise in the feed"],
      "offer.croissance.for": "Active brands", "offer.croissance.name": "GROWTH", "offer.croissance.items": ["8 reels a month", "Hooks suggested for every video", "Captions and 5 chosen hashtags"],
      "offer.podcast.for": "Podcasts", "offer.podcast.name": "PODCAST INTO 6 SHORTS", "offer.podcast.items": ["1 full episode", "The 6 best moments", "Vertical framing on whoever speaks"],
      "offer.signature.for": "Brands", "offer.signature.name": "SIGNATURE STYLE", "offer.signature.items": ["A style created for your brand", "Colours, type, sounds and ending", "Reusable on all your videos"],
      "sample.title": "SEND A VIDEO.<br><em>10 FREE SECONDS.</em>", "sample.body": "I edit 10 seconds of your video in your style. You see the result before deciding.",
      "sample.btn": "Get my sample", "sample.msg": "Hi! I want my free 10-second sample.",
      "builder.h3": "PREPARE YOUR REQUEST", "builder.type": "What you want", "builder.count": "How many", "builder.sector": "Your sector",
      "builder.types": ["Reels", "Product ad", "Podcast into shorts", "Custom style"],
      "builder.counts": ["1 video", "4 a month", "8 a month", "Not sure yet"],
      "builder.sectors": ["Coaching / gym", "E-commerce", "Phones", "Fashion", "Food", "Travel", "Other"],
      "builder.msg": "Hi! I'm looking for: {type} ({count}). My sector: {sector}.", "builder.send": "Send on WhatsApp", "builder.copy": "Copy the message", "builder.copied": "Copied",
      "faq.tag": "FAQ", "faq.h2": "QUESTIONS.",
      "faq.1.q": "Do I need to film with a pro camera?", "faq.1.a": "No. A phone is enough. I have already turned a 352×624 WhatsApp video into a clean 1080×1920 ad.",
      "faq.2.q": "My video already has subtitles and stickers. Is that a problem?", "faq.2.a": "No. I cover or remove them, then redo the edit. Most projects in this portfolio started from videos that were already edited.",
      "faq.3.q": "Which languages do you work in?", "faq.3.a": "Tunisian Darija, Arabic, French and English, with word-by-word subtitles.",
      "faq.4.q": "What about music, is there a copyright risk?", "faq.4.a": "The music in my edits is composed to measure, and the sounds come from libraries that allow commercial use.",
      "faq.5.q": "Can you help with the script and the hook?", "faq.5.a": "Yes. I can suggest several openings, write the caption and pick the 5 hashtags.",
      "faq.6.q": "Can you keep my current style?", "faq.6.a": "Yes. I can reuse your colours and logo, or create a style that belongs only to your brand.",
      "end.tag": "End card", "end.ask": "YOUR NEXT REEL?", "end.lead": "Tell me about your video.", "end.note": "Videos are shown with the consent of the people in them.",
      "end.alt": "Rafa Edits, pro production and editing",
      "contact.call": "Call", "contact.mail": "Email", "contact.msg": "Hi! I saw your website.",
      "box.aria": "Project", "box.close": "Close", "box.after": "After", "box.before": "Before", "box.cta": "I want this for my page",
      "box.msg": "Hi! I saw « {title} » and I want the same.",
      "track.HOOK": "HOOK", "track.SHOWREEL": "SHOWREEL", "track.AVANT / APRÈS": "BEFORE / AFTER", "track.STYLES": "STYLES", "track.TRAVAUX": "WORK",
      "track.MÉTHODE": "METHOD", "track.AVIS": "REVIEWS", "track.OFFRES": "OFFERS", "track.FAQ": "FAQ", "track.CARTE DE FIN": "END CARD",
      "cat.Voyage & Omra": "Travel & Umrah", "cat.Téléphonie & Tech": "Phones & Tech", "cat.Podcast & Business": "Podcast & Business", "cat.Coaching & Gym": "Coaching & Gym",
      "cat.E-commerce": "E-commerce", "cat.Mode": "Fashion", "cat.Food": "Food", "cat.Santé & Bien-être": "Health & Wellbeing", "cat.Immobilier": "Real estate", "cat.Marques & SaaS": "Brands & SaaS",
      "langs.Darija": "Darija", "langs.Arabe": "Arabic", "langs.Anglais": "English", "langs.Darija + Français": "Darija + French", "langs.Sans voix": "No voice",
      "styleName.Pub Sponsorisée": "Sponsored Ad",
    },
    ar: {
      "meta.title": "Rafa Edits | مونتاج ريلز، إشهارات و موشن ديزاين",
      "meta.desc": "مونتاج ريلز، إشهارات للمنتوجات و موشن ديزاين للكوتشات، الحوانت و الماركات. قبل و بعد و مشاريع حقيقية.",
      "lang.label": "اللغة",
      "role": "إنتاج و مونتاج احترافي",
      "brand.aria": "Rafa Edits، ارجع للفوق",
      "nav.cmp": "قبل / بعد", "nav.work": "الخدمة", "nav.offers": "العروض", "nav.contact": "تواصل",
      "hero.aria": "الفيديو متاعك عندو ثانيتين باش يوقّف الصبع.",
      "hero.l1": "الفيديو متاعك", "hero.l2": "عندو ثانيتين", "hero.l3": "باش يوقّف", "hero.l4": "الصبع.",
      "hero.lead": "مونتاج ريلز، إشهارات للمنتوجات و موشن ديزاين للكوتشات، الحوانت و الماركات.",
      "hero.cta1": "شوف الشوريل", "hero.cta2": "10 ثواني بلاش",
      "names.aria": "مشاريع البورتفوليو",
      "reel.h2": "35 ثانية.<br>7 ستايلات.", "reel.body": "أسرع طريقة باش تشوف شنوّة نعمل. حلّ الصوت.",
      "reel.off": "الصوت: مسكّر", "reel.on": "الصوت: محلول", "cursor.sound": "صوت",
      "stats.videos": "فيديو في البورتفوليو", "stats.styles": "ستايل مختلف", "stats.langs": "لغات: دارجة، عربي، فرنسي، إنجليزي",
      "stats.followers": "متابع في 9 صفحات من البورتفوليو",
      "cmp.tag": "قبل / بعد", "cmp.h2": "زلّق البارة.", "cmp.body": "على اليسار الفيديو الأصلي، على اليمين المونتاج. نفس اللحظة، نفس الصوت.",
      "cmp.before": "قبل", "cmp.after": "بعد", "cmp.range": "قارن قبل و بعد", "cmp.tabs": "اختار مشروع", "cmp.podcast": "بودكاست",
      "style.for": "لـ:", "style.swipe": "زلّق ›", "style.n": "ستايل",
      "style.1.txt": "عالم شفّاف كيف البلّار، كروت طايرة و ترجمة كلمة بكلمة. الوجه يقعد في الوسط.", "style.1.who": "كوتشات، خبراء، إي كومرس",
      "style.2.txt": "روح مجلّة تتحرّك: كتيبة سيريف مايلة، كلمات كبار و أشياء تطلع في الكادر.", "style.2.who": "بودكاست، بيزنس، بيرسونال براند",
      "style.3.txt": "ستوديو مظلم و لون واحد بارز. كل ميزة في المنتوج تبان على الشاشة.", "style.3.who": "تليفونات، أدوات، حوانت تكنولوجيا",
      "style.4.txt": "كلمات كبار مزروعة في السماء و على الحيوط، ورا الناس. مخدومة للأراضي و الديار.", "style.4.who": "عقارات، أراضي، وكالات",
      "style.5.txt": "اللبسة ملبوسة، الديكور يتبدّل، و الماركة تجي في الآخر.", "style.5.who": "موضة و ماركات حوايج",
      "style.6.name": "إشهار مموّل", "style.6.txt": "الشخص كبير في الكادر، العرض و الأسوام على الشاشة. الفيديو يوصّل طول للحجز.", "style.6.who": "وكالات، خدمات، حوانت",
      "style.7.txt": "أحسن لحظات من حلقة طويلة، مكدرة على اللي يحكي.", "style.7.who": "بودكاست و مقابلات",
      "work.tag": "الخدمة", "work.h2": "الخدمة الكلّ.", "work.body": "مرتّبة حسب المجال. تحت كل فيديو: منين بدينا، المونتاج، و شنوّة تسلّم.",
      "work.chips": "فلتر حسب المجال", "work.more": "شوف المشاريع الكل", "work.all": "الكل", "work.watch": "▶ شوف", "work.plusBefore": " + قبل",
      "work.podcast": "بودكاست في 6 شورتس", "work.shorts": "الـ6 شورتس", "work.watchAria": "شوف", "cursor.watch": "شوف",
      "case.challenge": "التحدّي", "case.work": "المونتاج", "case.result": "النتيجة",
      "method.tag": "الطريقة", "method.h2": "كيفاش نخدمو.",
      "method.1.h": "البريف", "method.1.p": "تبعثلي الفيديو، الهدف متاعك و الصفحة. التليفون يكفي باش تصوّر.",
      "method.2.h": "الهوك و الهيكلة", "method.2.p": "نختار أحسن بداية و الستايل اللي يمشي مع الماركة متاعك.",
      "method.3.h": "المونتاج", "method.3.p": "صوت نظيف، ترجمة، موشن ديزاين، أصوات و موسيقى.",
      "method.4.h": "التسليم", "method.4.p": "يوصلك الفيديو حاضر للنشر، تعطيني رايك، و نصلّح.",
      "tools.tag": "البرامج",
      "avis.tag": "آراء", "avis.h2": "شنوّة قالو.", "avis.body": "فوكالات بعثوهملي الكليونات على الواتساب بعد ما خذاو الخدمة. انزل باش تسمع.",
      "avis.play": "اسمع", "avis.pause": "وقّف", "avis.seek": "البلاصة",
      "tool.Montage et son": "مونتاج و صوت", "tool.Motion design et effets": "موشن ديزاين و إفكتات",
      "tool.Miniatures et retouches": "مينياتورات و روتوش", "tool.Logos et éléments vectoriels": "لوغوات و عناصر فيكتور",
      "offers.tag": "العروض", "offers.h2": "اختار الفورما متاعك.", "offers.price": "السوم حسب الطلب", "offers.choose": "اختار",
      "offers.msg": "عسلامة! يهمّني العرض {name}.",
      "offer.pub.for": "إي كومرس", "offer.pub.name": "إشهار يبيع", "offer.pub.items": ["إشهار واحد لمنتوج حتى 60 ثانية", "3 بدايات مختلفة باش تجرّبهم", "الفوايد تبان كيف البراهين", "دعوة واضحة للطلب"],
      "offer.reel-test.for": "باش تجرّب", "offer.reel-test.name": "ريل تجربة", "offer.reel-test.items": ["ريل واحد حتى 60 ثانية", "صوت نظيف و ترجمة", "موشن ديزاين، أصوات و موسيقى", "كارت في الآخر بصفحتك"],
      "offer.presence.for": "كوتشات و حوانت", "offer.presence.name": "حضور", "offer.presence.items": ["4 ريلز في الشهر", "ستايل ثابت للماركة متاعك", "الفيديوات متاعك يتعرفو في الفيد"],
      "offer.croissance.for": "ماركات نشيطة", "offer.croissance.name": "نموّ", "offer.croissance.items": ["8 ريلز في الشهر", "هوكات مقترحة لكل فيديو", "كابشن و 5 هاشتاغات مختارين"],
      "offer.podcast.for": "بودكاست", "offer.podcast.name": "بودكاست في 6 شورتس", "offer.podcast.items": ["حلقة كاملة", "أحسن 6 لحظات", "كادر عمودي على اللي يحكي"],
      "offer.signature.for": "ماركات", "offer.signature.name": "ستايل خاص", "offer.signature.items": ["ستايل مخدوم للماركة متاعك", "ألوان، خطوط، أصوات و نهاية الفيديو", "تعاودو تستعملو في الفيديوات الكل"],
      "sample.title": "ابعث فيديو.<br><em>10 ثواني بلاش.</em>", "sample.body": "نمونتيلك 10 ثواني من الفيديو متاعك بالستايل متاعك. تشوف النتيجة قبل ما تقرّر.",
      "sample.btn": "نحب العيّنة متاعي", "sample.msg": "عسلامة! نحب العيّنة البلاش متاع 10 ثواني.",
      "builder.h3": "حضّر الطلب متاعك", "builder.type": "شنوّة تحب", "builder.count": "قدّاش", "builder.sector": "المجال متاعك",
      "builder.types": ["ريلز", "إشهار منتوج", "بودكاست في شورتس", "ستايل على قياسك"],
      "builder.counts": ["فيديو واحد", "4 في الشهر", "8 في الشهر", "مازلت ما نعرفش"],
      "builder.sectors": ["كوتشينغ / صالة", "إي كومرس", "تليفونات", "موضة", "ماكلة", "سفر", "حاجة أخرى"],
      "builder.msg": "عسلامة! نلوّج على: {type} ({count}). المجال متاعي: {sector}.", "builder.send": "ابعث على واتساب", "builder.copy": "انسخ الميساج", "builder.copied": "تنسخ",
      "faq.tag": "أسئلة", "faq.h2": "أسئلة.",
      "faq.1.q": "لازمني نصوّر بكاميرا برو؟", "faq.1.a": "لا. التليفون يكفي. سبقلي حوّلت فيديو واتساب 352×624 لإشهار نظيف 1080×1920.",
      "faq.2.q": "الفيديو متاعي فيه ترجمة و ستيكرز. مشكلة؟", "faq.2.a": "لا. نغطّيهم ولا نفسخهم، و بعد نعاود المونتاج. أغلب المشاريع في البورتفوليو بداو من فيديوات ممنتجة من قبل.",
      "faq.3.q": "بأنا لغات تخدم؟", "faq.3.a": "دارجة تونسية، عربي، فرنسي و إنجليزي، مع ترجمة كلمة بكلمة.",
      "faq.4.q": "و الموسيقى، فما خطر متاع حقوق؟", "faq.4.a": "الموسيقى في المونتاج متاعي مكتوبة على قياس الفيديو، و الأصوات من مكتبات مسموحة للاستعمال التجاري.",
      "faq.5.q": "تنجّم تعاوني في السكريبت و الهوك؟", "faq.5.a": "إيه. نقترح عليك برشا بدايات، نكتب الكابشن و نختار الـ5 هاشتاغات.",
      "faq.6.q": "تنجّم تحافظ على الستايل متاعي؟", "faq.6.a": "إيه. ناخو الألوان و اللوغو متاعك، ولا نخلقلك ستايل خاص بالماركة متاعك برك.",
      "end.tag": "الكارت الأخيرة", "end.ask": "الريل الجاي متاعك؟", "end.lead": "احكيلي على الفيديو متاعك.", "end.note": "الفيديوات معروضة بموافقة الناس اللي فيهم.",
      "end.alt": "Rafa Edits، إنتاج و مونتاج احترافي",
      "contact.call": "اتصل", "contact.mail": "إيميل", "contact.msg": "عسلامة! شفت السيت متاعك.",
      "box.aria": "المشروع", "box.close": "سكّر", "box.after": "بعد", "box.before": "قبل", "box.cta": "نحب هكا لصفحتي",
      "box.msg": "عسلامة! شفت « {title} » و نحب كيفو.",
      "track.HOOK": "الهوك", "track.SHOWREEL": "الشوريل", "track.AVANT / APRÈS": "قبل / بعد", "track.STYLES": "الستايلات", "track.TRAVAUX": "الخدمة",
      "track.MÉTHODE": "الطريقة", "track.AVIS": "الآراء", "track.OFFRES": "العروض", "track.FAQ": "أسئلة", "track.CARTE DE FIN": "الكارت الأخيرة",
      "cat.Voyage & Omra": "سفر و عمرة", "cat.Téléphonie & Tech": "تليفونات و تكنولوجيا", "cat.Podcast & Business": "بودكاست و بيزنس", "cat.Coaching & Gym": "كوتشينغ و صالة",
      "cat.E-commerce": "إي كومرس", "cat.Mode": "موضة", "cat.Food": "ماكلة", "cat.Santé & Bien-être": "صحة و راحة نفسية", "cat.Immobilier": "عقارات", "cat.Marques & SaaS": "ماركات و منصّات",
      "langs.Darija": "دارجة", "langs.Arabe": "عربي", "langs.Anglais": "إنجليزي", "langs.Darija + Français": "دارجة + فرنسي", "langs.Sans voix": "بلا صوت",
      "styleName.Pub Sponsorisée": "إشهار مموّل",
    },
  };

  const read = () => { try { return localStorage.getItem("raf-lang"); } catch { return null; } };
  const asked = new URLSearchParams(location.search).get("lang");
  const lang = ["fr", "en", "ar"].includes(asked) ? asked : ["fr", "en", "ar"].includes(read()) ? read() : "fr";
  const dict = D[lang] || {};
  // t(key, french): the French text is the fallback, so a missing key never leaves a hole
  const t = (key, fr) => (key in dict ? dict[key] : fr);
  const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (lang !== "fr") {
    document.title = t("meta.title", document.title);
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta.desc", ""));
    document.querySelectorAll("[data-i]").forEach((el) => { if (el.dataset.i in dict) el.innerHTML = dict[el.dataset.i]; });
    for (const attr of ["aria-label", "alt", "title"]) {
      document.querySelectorAll(`[data-i-${attr}]`).forEach((el) => { const k = el.getAttribute(`data-i-${attr}`); if (k in dict) el.setAttribute(attr, dict[k]); });
    }
  }

  // the switch: remembers the choice and reloads, so every part of the page is built once in the right language
  const pick = document.getElementById("lang");
  if (pick) {
    pick.value = lang;
    pick.setAttribute("aria-label", t("lang.label", "Langue"));
    pick.addEventListener("change", () => {
      try { localStorage.setItem("raf-lang", pick.value); } catch {}
      const u = new URL(location.href);
      if (pick.value === "fr") u.searchParams.delete("lang"); else u.searchParams.set("lang", pick.value);
      location.href = u.toString();
    });
  }

  window.I18N = { lang, t, fill };
})();
