/**
 * Full bodies for the second and third insight articles (Tomer, 3.12), in the same block structure as the
 * first article in messages/<locale>.json (f.pages.article). Kept in its own file so the messages files stay
 * untouched. Arabic copy is a first draft, unverified pending Thomas (see docs/plan.md).
 */
import type { InsightSlug } from "./content";

type Block = { k: "intro" | "point" | "quote" | "rule" | "closing"; n?: string; title?: string; text?: string };
export type ArticleBody = { toc: string[]; blocks: Block[] };

/** Plausible past publish dates, one per article (Tomer, 3.12). */
export const publishDates: Record<InsightSlug, { en: string; ar: string }> = {
  "practical-ways-to-use-ai": { en: "September 9, 2026", ar: "9 سبتمبر 2026" },
  "building-an-ai-roadmap": { en: "September 30, 2026", ar: "30 سبتمبر 2026" },
  "ai-business-content-creation": { en: "October 21, 2026", ar: "21 أكتوبر 2026" },
};

const p = (n: string, title: string, text: string): Block => ({ k: "point", n, title, text });
const toc = (blocks: Block[]) => blocks.filter((b) => b.k === "point").map((b) => b.title as string);

const roadmapEn: Block[] = [
  { k: "intro", text: "Most businesses do not lack AI ideas. They lack a way to choose between them. A good roadmap turns a long list of possibilities into a short, ordered plan: what to build first, what to leave for later and what is not worth the investment at all. Here is the approach we use with our clients, step by step." },
  p("01", "Start With The Work, Not The Tool", "Before looking at any product, look at how work actually moves through your business. Where do customers wait for an answer? Where does your team copy information from one system to another? Which tasks are done the same way every day, and which ones depend on judgement? Write these down in plain language, with the people who do the work in the room. The best AI opportunities usually hide in the boring, repetitive parts of the day, not in the most exciting demo you saw online. A tool chosen first and justified later almost always ends up as one more subscription nobody uses."),
  p("02", "Score Every Idea On Value And Effort", "Once you have a list, give each idea two simple scores. Value: how much time, money or customer experience it would really change if it worked well. Effort: how much data, integration and change it needs before it can run. Be honest about both. An idea that saves a few minutes a week is not worth a complex project, and an idea with huge value may still need groundwork before it can start. Put the ideas on a simple grid. The ones with high value and manageable effort are your first candidates. The ones with low value and high effort can be crossed off with confidence."),
  p("03", "Pick One First Project That Proves The Point", "The first project matters more than its size suggests. It shows your team what AI can do in your business, builds trust and creates the habits you will rely on later. Choose something visible, measurable and contained: answering common customer questions on WhatsApp, preparing a weekly report automatically, or routing new leads to the right person. Define in advance what success looks like, for example faster replies or fewer manual steps, so you can judge the result on facts rather than impressions. Avoid starting with a process that touches every department at once."),
  { k: "quote", text: "A roadmap is not a list of everything AI can do. It is a decision about what it should do first." },
  p("04", "Prepare Your Data And Your People", "AI works with the information you give it. If customer details live in three different places, or your price list exists only in someone's head, the first step is to bring that information into order. This does not need to be perfect, but it needs to be clear and current. Just as important is the team. Explain what the new system will do, what it will not do and how it changes their day. People who understand the goal become the best source of improvements. People who feel replaced will quietly work around the system."),
  p("05", "Plan The Next Steps, Then Review Often", "With a first project running, the rest of the roadmap becomes easier to plan. Each new step should build on what already works: the same data, the same channels, the same team habits. Keep the plan short, a few clear stages rather than a long schedule, and review it regularly. Business priorities change, and so do the tools. A roadmap that is checked every few months stays useful. A roadmap written once and filed away quickly becomes a document nobody reads."),
  { k: "rule" },
  { k: "closing", text: "A clear roadmap saves more than money. It saves the frustration of projects that start with enthusiasm and end without results. If you want help choosing where to begin, one focused conversation is usually enough to find the first step that makes sense for your business." },
];

const contentEn: Block[] = [
  { k: "intro", text: "For years, good business content meant a production day: a crew, a location, a script and weeks of editing. That model still has its place, but it is no longer the only way. AI now lets businesses create videos, ads and social content from material they already have, faster and in more versions than before. Here is what is changing, and how to use it well." },
  p("01", "From Production Days To Continuous Content", "The biggest change is not quality, it is rhythm. When every video needs a shoot, content is planned in large, rare batches. With AI, a product photo, a short brief and your brand guidelines can become a finished video or a set of ads in a fraction of the time. That makes it practical to publish steadily, test new ideas and respond to what is happening in your market this week, not next quarter. Content becomes an ongoing process rather than an annual event."),
  p("02", "One Message, Every Format And Language", "A single idea now needs to live in many places: a vertical video for social media, a square post, a banner for the website and a short clip for WhatsApp status. In the UAE it usually needs to work in both Arabic and English. AI makes adapting one message into all of these formats fast and consistent. Voice, subtitles and on-screen text can be produced in each language, so every audience gets content that feels made for them rather than translated as an afterthought."),
  p("03", "Your Brand Stays In Charge", "The fear many owners have is that AI content will look generic. It will, if it is made without rules. The answer is to define the brand first: colours, fonts, tone of voice, the words you use and the words you never use. With those rules in place, AI becomes a production assistant that works inside your identity, not around it. Every piece should still be reviewed by someone who knows the business before it goes out."),
  { k: "quote", text: "AI does not replace a clear message. It lets a clear message reach more people, in more formats, more often." },
  p("04", "Know What AI Content Is For", "AI video and visuals are excellent for marketing, product explanations, project visualisations and social content. They are an illustration, not a technical document, and they should be presented that way. Be transparent where it matters, avoid showing things that do not exist as if they were real, and keep real photos for situations where customers need to see exactly what they will get. Used honestly, AI content builds attention and trust at the same time."),
  p("05", "Start Small And Measure", "The best way to begin is with one channel and one type of content, for example short product videos for social media. Publish consistently for a few weeks, watch which messages get responses and refine from there. Measure what matters to the business, such as enquiries, messages and visits, not only views. Once the process works for one format, expanding it to others is straightforward, because the brand rules and the workflow are already in place."),
  { k: "rule" },
  { k: "closing", text: "Content creation is no longer limited by budget days and studio time. It is limited by clarity: knowing what you want to say and who you want to reach. If you want to see how this could work with your own brand and material, we are happy to talk it through." },
];

const roadmapAr: Block[] = [
  { k: "intro", text: "معظم الشركات لا ينقصها أفكار للذكاء الاصطناعي، بل ينقصها طريقة للاختيار بينها. خارطة الطريق الجيدة تحوّل قائمة طويلة من الاحتمالات إلى خطة قصيرة ومرتّبة: ماذا نبني أولاً، وماذا نؤجّل، وما الذي لا يستحق الاستثمار أصلاً. إليك الطريقة التي نعتمدها مع عملائنا، خطوة بخطوة." },
  p("01", "ابدأ بالعمل لا بالأداة", "قبل النظر إلى أي منتج، انظر إلى طريقة سير العمل فعلياً في شركتك. أين ينتظر العملاء الرد؟ أين ينقل فريقك المعلومات من نظام إلى آخر يدوياً؟ ما المهام التي تُنجز بالطريقة نفسها كل يوم، وما المهام التي تحتاج إلى تقدير شخصي؟ دوّن ذلك بلغة بسيطة، وبحضور من يقومون بالعمل. أفضل فرص الذكاء الاصطناعي تختبئ عادةً في الأجزاء المتكررة من اليوم، لا في أكثر العروض إبهاراً على الإنترنت."),
  p("02", "قيّم كل فكرة حسب القيمة والجهد", "بعد إعداد القائمة، امنح كل فكرة تقييمين بسيطين. القيمة: كم ستغيّر فعلاً في الوقت أو المال أو تجربة العميل إذا نجحت. الجهد: كم تحتاج من بيانات وربط وتغيير قبل أن تعمل. كن صادقاً في الاثنين. الأفكار ذات القيمة العالية والجهد المعقول هي مرشحاتك الأولى، والأفكار ذات القيمة المنخفضة والجهد العالي يمكن استبعادها بثقة."),
  p("03", "اختر مشروعاً أول يثبت الفكرة", "المشروع الأول أهم مما يوحي به حجمه. فهو يُظهر لفريقك ما يمكن أن يقدّمه الذكاء الاصطناعي في عملك، ويبني الثقة والعادات التي ستعتمد عليها لاحقاً. اختر شيئاً واضحاً وقابلاً للقياس ومحدوداً، مثل الرد على الأسئلة الشائعة عبر واتساب أو إعداد تقرير أسبوعي تلقائياً. وحدّد مسبقاً كيف يبدو النجاح، حتى تحكم على النتيجة بالحقائق لا بالانطباعات."),
  { k: "quote", text: "خارطة الطريق ليست قائمة بكل ما يستطيع الذكاء الاصطناعي فعله، بل قرار بما يجب أن يفعله أولاً." },
  p("04", "جهّز بياناتك وفريقك", "يعمل الذكاء الاصطناعي بالمعلومات التي تقدّمها له. إذا كانت بيانات العملاء موزعة على عدة أماكن، أو كانت قائمة الأسعار في ذهن شخص واحد، فالخطوة الأولى هي ترتيب هذه المعلومات. ولا يقل الفريق أهمية: اشرح ما سيفعله النظام الجديد وما لن يفعله وكيف سيغيّر يومهم. من يفهم الهدف يصبح أفضل مصدر للتحسين."),
  p("05", "خطّط للخطوات التالية وراجع باستمرار", "مع تشغيل المشروع الأول، يصبح التخطيط لبقية الخارطة أسهل. يجب أن تبني كل خطوة جديدة على ما يعمل بالفعل: البيانات نفسها والقنوات نفسها وعادات الفريق نفسها. اجعل الخطة قصيرة بمراحل واضحة، وراجعها بانتظام، لأن أولويات العمل والأدوات تتغيّر."),
  { k: "rule" },
  { k: "closing", text: "خارطة الطريق الواضحة توفّر أكثر من المال، فهي توفّر إحباط المشاريع التي تبدأ بحماس وتنتهي بلا نتائج. إذا أردت مساعدة في اختيار نقطة البداية، فمحادثة واحدة مركّزة تكفي عادةً." },
];

const contentAr: Block[] = [
  { k: "intro", text: "لسنوات، كان المحتوى التجاري الجيد يعني يوم تصوير كاملاً: طاقم وموقع ونص وأسابيع من المونتاج. ما زال لهذا النموذج مكانه، لكنه لم يعد الطريق الوحيد. يتيح الذكاء الاصطناعي اليوم إنتاج الفيديوهات والإعلانات ومحتوى التواصل الاجتماعي من مواد تملكها الشركة أصلاً، بسرعة أكبر وبنسخ أكثر. إليك ما الذي يتغيّر وكيف تستفيد منه جيداً." },
  p("01", "من أيام التصوير إلى محتوى مستمر", "التغيير الأكبر ليس في الجودة بل في الإيقاع. عندما يحتاج كل فيديو إلى تصوير، يُخطَّط المحتوى على دفعات كبيرة ونادرة. أما مع الذكاء الاصطناعي، فصورة منتج وملخص قصير وهوية علامتك يمكن أن تتحوّل إلى فيديو جاهز أو مجموعة إعلانات في وقت أقصر بكثير، فيصبح النشر المنتظم وتجربة الأفكار الجديدة أمراً عملياً."),
  p("02", "رسالة واحدة بكل الصيغ واللغات", "الفكرة الواحدة تحتاج اليوم إلى أن تظهر في أماكن كثيرة: فيديو عمودي للتواصل الاجتماعي، ومنشور مربع، وبانر للموقع، ومقطع قصير لحالة واتساب. وفي الإمارات تحتاج عادةً إلى العربية والإنجليزية معاً. يجعل الذكاء الاصطناعي تكييف الرسالة لكل هذه الصيغ سريعاً ومتسقاً، مع صوت وترجمة ونصوص بكل لغة."),
  p("03", "علامتك التجارية هي صاحبة القرار", "يخشى كثير من أصحاب الأعمال أن يبدو محتوى الذكاء الاصطناعي عاماً ومكرراً، وهذا ما يحدث إذا صُنع بلا قواعد. الحل هو تحديد الهوية أولاً: الألوان والخطوط ونبرة الصوت والكلمات التي تستخدمها والتي لا تستخدمها أبداً. ومع ذلك، يجب أن يراجع كل عمل شخص يعرف الشركة قبل نشره."),
  { k: "quote", text: "الذكاء الاصطناعي لا يحلّ محل الرسالة الواضحة، بل يوصلها إلى عدد أكبر من الناس، بصيغ أكثر، وبوتيرة أعلى." },
  p("04", "اعرف لماذا تستخدم محتوى الذكاء الاصطناعي", "فيديوهات الذكاء الاصطناعي ممتازة للتسويق وشرح المنتجات وتصوّر المشاريع ومحتوى التواصل الاجتماعي. إنها توضيح بصري لا وثيقة فنية، ويجب تقديمها على هذا الأساس. كن شفافاً حيث يهم ذلك، واحتفظ بالصور الحقيقية للحالات التي يحتاج فيها العميل إلى رؤية ما سيحصل عليه بالضبط."),
  p("05", "ابدأ صغيراً وقِس النتائج", "أفضل بداية هي قناة واحدة ونوع واحد من المحتوى، مثل فيديوهات قصيرة للمنتجات. انشر بانتظام لبضعة أسابيع، وراقب الرسائل التي تلقى تفاعلاً، وطوّر على أساسها. قِس ما يهم العمل مثل الاستفسارات والرسائل والزيارات، لا المشاهدات فقط."),
  { k: "rule" },
  { k: "closing", text: "لم يعد إنتاج المحتوى محدوداً بالميزانية وأيام الاستوديو، بل بالوضوح: أن تعرف ماذا تريد أن تقول ولمن. إذا أردت أن ترى كيف يمكن أن يعمل ذلك مع علامتك وموادك، يسعدنا أن نتحدث." },
];

const bodies: Partial<Record<InsightSlug, { en: Block[]; ar: Block[] }>> = {
  "building-an-ai-roadmap": { en: roadmapEn, ar: roadmapAr },
  "ai-business-content-creation": { en: contentEn, ar: contentAr },
};

export function articleBody(locale: string, slug: InsightSlug): ArticleBody | null {
  const b = bodies[slug];
  if (!b) return null;
  const blocks = locale === "ar" ? b.ar : b.en;
  return { toc: toc(blocks), blocks };
}

export function publishDate(locale: string, slug: InsightSlug): string {
  const d = publishDates[slug];
  return locale === "ar" ? d.ar : d.en;
}

/** Swaps the publish-date placeholder in an article meta line for the real date. */
export function withDate(meta: unknown, locale: string, slug: InsightSlug): string {
  return String(meta ?? "").replace(/\[(PUBLISH DATE|يُستكمل: تاريخ النشر)\]/, publishDate(locale, slug));
}
