import { LinkItem, RecipeItem, RoutineItem, ShoppingItem, TaskItem, IdeaItem } from "../types";

export const presetLinks: LinkItem[] = [
  {
    id: "link-1",
    title: "روتين كوري للبشرة الزجاجية / Korean Glass Skin Treatment Tutorial",
    url: "https://www.youtube.com/watch?v=F3_G_IqFmNo",
    category: "skin",
    platform: "youtube",
    addedAt: new Date().toISOString()
  },
  {
    id: "link-2",
    title: "تمارين مساج ونحت عضلات الوجه والفك / Face Sculpting Massage Yoga",
    url: "https://www.youtube.com/watch?v=W0S4vB0fS6E",
    category: "skin",
    platform: "youtube",
    addedAt: new Date().toISOString()
  },
  {
    id: "link-3",
    title: "تمارين تمدد كامل للجسم لزيادة المرونة والاسترخاء / Full Body Stretching",
    url: "https://www.youtube.com/watch?v=g_tea8ZNk5A",
    category: "body",
    platform: "youtube",
    addedAt: new Date().toISOString()
  }
];

export const presetRecipes: RecipeItem[] = [
  {
    id: "recipe-1",
    title: "ماسك الزبادي والعسل للترطيب وتفتيح الوجه / Yogurt & Honey Glow Mask",
    ingredients: "• 2 ملعقة كبيرة زبادي طبيعي دافئ / 2 tbsp plain organic yogurt\n• 1 ملعقة كبيرة عسل نحل طبيعي / 1 tbsp raw pure honey\n• 3 قطرات زيت اللوز الحلو / 3 drops sweet almond oil",
    steps: "1. اخلطي المكونات في وعاء معقم حتى تتجانس تماماً.\n2. ضعي الخليط بلطف على وجه ورقبة نظيفين لمدة 15-20 دقيقة.\n3. اشطفي بالماء الفاتر ثم ماء بارد لقفل المسام وضعي كريم الترطيب.\n\nMix yogurt, honey, and almond oil. Apply to clean face/neck for 20 mins. Rinse with warm, then cool water.",
    category: "face",
    notes: "يستخدم مرتين أسبوعياً لترطيب عميق ونضارة فورية. ممتاز قبل المناسبات / Apply twice weekly for an instant radiant glow.",
    addedAt: new Date().toISOString()
  },
  {
    id: "recipe-2",
    title: "مقشر سكر البني وزيت جوز الهند لنعومة الجسم / Brown Sugar & Coconut body Polish",
    ingredients: "• 1/2 كوب سكر بني عضوي / 1/2 cup organic brown sugar\n• 3 ملاعق كبيرة زيت جوز هند دافئ / 3 tbsp warm coconut oil\n• 1 ملعقة صغيرة من تفل القهوة (اختياري للسيلوليت) / 1 tsp coffee grounds",
    steps: "1. امزجي السكر مع زيت جوز الهند والقهوة في وعاء نظيف.\n2. دلكي بشرة الجسم المبللة بحركات دائرية رقيقة تحت الدش.\n3. ركزي على المناطق الجافة والمكوعين، ثم اشطفي بالماء الدافئ وجففي بلطف.\n\nCombine brown sugar, oil, and coffee. Massage on damp body gently, then rinse for silky touch.",
    category: "body",
    notes: "يعمل على تجديد الخلايا وتغذية عميقة جداً بفضل جوز الهند / Renews skin cells and locks intensive moisture.",
    addedAt: new Date().toISOString()
  },
  {
    id: "recipe-3",
    title: "تونيك إكليل الجبل (الروزماري) لتقوية وتطويل الشعر / Rosemary Herbal Hair Tonic",
    ingredients: "• 3 أعواد روزماري (إكليل جبل طازج) / 3 fresh rosemary sprigs\n• 1 كوب ماء مغلي / 1 cup boiled distilled water\n• 5 قطرات زيت أساسي شجرة الشاي / 5 drops tea tree essential oil",
    steps: "1. انقعي أعواد الروزماري في الماء المغلي لـ 30 دقيقة وغطيه لحفظ الزيوت الطيارة.\n2. بعد أن يبرد تماماً، صفيه وضعيه في بخاخ نظيف مع إضافة زيت الشاي.\n3. بّخي فروة الرأس يومياً مع تدليك بأطراف الأصابع لـ 5 دقائق بدون شطف.\n\nSteep rosemary in hot water for 30 mins. Filter into spray bottle, add tea tree oil. Spray scalp daily and massage.",
    category: "hair",
    notes: "يحفز بصيلات الشعر، يمنع التساقط ويحسن الدورة الدموية / Stimulates follicles, anti-hairfall, improves scalp health.",
    addedAt: new Date().toISOString()
  }
];

export const presetRoutines: RoutineItem[] = [
  // Morning Routine
  {
    id: "rout-morning-1",
    type: "morning",
    category: "quran",
    text: "قراءة صفحتين من الورد القرآني بعد صلاة الفجر / Read 2 pages of daily Quran",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-morning-2",
    type: "morning",
    category: "azkar",
    text: "تلاوة أذكار الصباح كاملة لجلب الطمأنينة / Recite Morning Azkar",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-morning-3",
    type: "morning",
    category: "prayer",
    text: "صلاة ركعتي الضحى (صلاة الأوابين) / Pray 2 Rak'as of Duha",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-morning-4",
    type: "morning",
    category: "custom",
    text: "شرب كوب ماء دافئ مع بضع قطرات ليمون / Warm water with lemon juice",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-morning-5",
    type: "morning",
    category: "custom",
    text: "تنظيف لطيف للبشرة، ترطيب خفيف، ووضع واقي الشمس / Skin cleanse & SPF shield",
    isCompleted: false,
    streakCount: 0
  },

  // Evening Routine
  {
    id: "rout-evening-1",
    type: "evening",
    category: "azkar",
    text: "تلاوة أذكار المساء بعد العصر أو قبل المغرب / Recite Evening Azkar",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-evening-2",
    type: "evening",
    category: "prayer",
    text: "المحافظة على صلاة المغرب والسنن والرواتب / Pray Maghrib and established Sunnah",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-evening-3",
    type: "evening",
    category: "custom",
    text: "شرب فنجان شاي أخضر أو يانسون دافئ مهدئ للأعصاب / Organic Chamomile or Lavender tea",
    isCompleted: false,
    streakCount: 0
  },

  // Night Routine
  {
    id: "rout-night-1",
    type: "night",
    category: "quran",
    text: "قراءة سورة الملك الحافظة والمنجية قبل النوم / Recite Surah Al-Mulk",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-night-2",
    type: "night",
    category: "azkar",
    text: "تسبيح وتكبير النوم وأذكار ما قبل النوم / Sleep Azkar and Bedtime Duas",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-night-3",
    type: "night",
    category: "prayer",
    text: "صلاة ركعتين قيام والوتر والاستغفار في السَّحَر / Pray Witr & Night Qiyam prayer",
    isCompleted: false,
    streakCount: 0
  },
  {
    id: "rout-night-4",
    type: "night",
    category: "custom",
    text: "تنظيف البشرة المزدوج (غسول زيتي ثم مائي)، ريتينول أو سيروم الترطيب لترميم نضارة الليل / Deep cleanse & retinol night recovery",
    isCompleted: false,
    streakCount: 0
  }
];

export const presetShopping: ShoppingItem[] = [
  {
    id: "shop-1",
    title: "زيت الجوجوبا العضوي للبشرة / Pure Organic Jojoba Face Oil",
    isCompleted: false,
    category: "cosmetics",
    addedAt: new Date().toISOString()
  },
  {
    id: "shop-2",
    title: "زنبق بري وشاي لافندر للتوتير والراحة / Lavender & Chamomile relaxation tea",
    isCompleted: false,
    category: "grocery",
    addedAt: new Date().toISOString()
  },
  {
    id: "shop-3",
    title: "فرشاة تدلية جافة لتنشيط الدورة الدموية / Dry Body Brush for massage",
    isCompleted: false,
    category: "general",
    addedAt: new Date().toISOString()
  }
];

export const presetTasks: TaskItem[] = [
  {
    id: "task-1",
    title: "غسيل وتعقيم جميع فرش المكياج وإسفنجات البيوتي بلندر / Washing makeup tools",
    priority: "high",
    isCompleted: false,
    addedAt: new Date().toISOString()
  },
  {
    id: "task-2",
    title: "شرب ٣ لتر ماء نقي لموازنة هيدرات البشرة / Target drinking 3 Liters water",
    priority: "high",
    isCompleted: false,
    addedAt: new Date().toISOString()
  },
  {
    id: "task-3",
    title: "عمل تمرين يوغا للكتفين وتخفيف توتر الرقبة / 10 Mins neck & posture alignment yoga",
    priority: "medium",
    isCompleted: false,
    addedAt: new Date().toISOString()
  }
];

export const presetIdeas: IdeaItem[] = [
  {
    id: "idea-1",
    title: "ترتيب ركن للعناية والجمال في الغرفة / Skincare vanity glow-up setup",
    content: "سأقوم بتنظيم الرفوف وإضاءة دافئة مع ركن مخصص للعناية والزيوت الطبيعية في زجاجات كهرمانية معتمة، وإضافة نبات البوتس الطبيعي المنعش لإضفاء حيوية.\nOrganize vanity space with clean trays, ambient LED makeup lights, botanical leafy green plant, and dark apothecary bottles for essential oils.",
    category: "Lifestyle / ديكور للغرفة",
    addedAt: new Date().toISOString()
  }
];
