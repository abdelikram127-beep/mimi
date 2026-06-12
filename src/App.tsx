import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Youtube, 
  Video, 
  Heart, 
  BookOpen, 
  Utensils, 
  Scissors, 
  Smile, 
  ShoppingBag, 
  CheckCircle, 
  FileText, 
  Plus, 
  Trash2, 
  Check, 
  Square, 
  Globe, 
  Layers, 
  Clock, 
  CornerDownLeft, 
  AlertCircle,
  ExternalLink,
  Flame,
  FileSpreadsheet
} from "lucide-react";
import { translations } from "./lib/translations";
import { 
  presetLinks, 
  presetRecipes, 
  presetRoutines, 
  presetShopping, 
  presetTasks, 
  presetIdeas 
} from "./lib/presets";
import { 
  LinkItem, 
  RecipeItem, 
  RoutineItem, 
  ShoppingItem, 
  TaskItem, 
  IdeaItem, 
  LinkCategory, 
  RecipeCategory, 
  RoutineType, 
  RoutineSubCategory, 
  TaskPriority 
} from "./types";

export default function App() {
  // Locale State
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const t = translations[lang];

  // Core Data Persistence with localStorage
  const [links, setLinks] = useState<LinkItem[]>(() => {
    const saved = localStorage.getItem("bloom_links");
    return saved ? JSON.parse(saved) : presetLinks;
  });

  const [recipes, setRecipes] = useState<RecipeItem[]>(() => {
    const saved = localStorage.getItem("bloom_recipes");
    return saved ? JSON.parse(saved) : presetRecipes;
  });

  const [routines, setRoutines] = useState<RoutineItem[]>(() => {
    const saved = localStorage.getItem("bloom_routines");
    return saved ? JSON.parse(saved) : presetRoutines;
  });

  const [shopping, setShopping] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem("bloom_shopping");
    return saved ? JSON.parse(saved) : presetShopping;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem("bloom_tasks");
    return saved ? JSON.parse(saved) : presetTasks;
  });

  const [ideas, setIdeas] = useState<IdeaItem[]>(() => {
    const saved = localStorage.getItem("bloom_ideas");
    return saved ? JSON.parse(saved) : presetIdeas;
  });

  // Active Tab state ("dashboard" or "ai" or "links" or "recipes" or "routines" or "shopping" or "tasks" or "ideas")
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // Filter Sub-categories
  const [linkFilter, setLinkFilter] = useState<string>("all");
  const [recipeFilter, setRecipeFilter] = useState<string>("all");
  const [routineFilter, setRoutineFilter] = useState<RoutineType | "all">("all");

  // Form states
  const [newLink, setNewLink] = useState({ title: "", url: "", category: "skin" as LinkCategory });
  const [newRecipe, setNewRecipe] = useState({ title: "", ingredients: "", steps: "", category: "face" as RecipeCategory, notes: "" });
  const [newRoutine, setNewRoutine] = useState({ text: "", type: "morning" as RoutineType, category: "custom" as RoutineSubCategory });
  const [newShop, setNewShop] = useState({ title: "", category: "cosmetics" });
  const [newTask, setNewTask] = useState({ title: "", priority: "medium" as TaskPriority });
  const [newIdea, setNewIdea] = useState({ title: "", content: "", category: "General" });

  // AI Random Box State
  const [aiText, setAiText] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiMessage, setAiMessage] = useState("");
  const [aiSource, setAiSource] = useState<"gemini" | "heuristics" | "">("");

  // Auto-Persist Changes
  useEffect(() => {
    localStorage.setItem("bloom_links", JSON.stringify(links));
  }, [links]);

  useEffect(() => {
    localStorage.setItem("bloom_recipes", JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem("bloom_routines", JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem("bloom_shopping", JSON.stringify(shopping));
  }, [shopping]);

  useEffect(() => {
    localStorage.setItem("bloom_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("bloom_ideas", JSON.stringify(ideas));
  }, [ideas]);

  // Next Prayer Helper (Dynamic Calculation just for aesthetic feel of bento)
  const [nextPrayerName, setNextPrayerName] = useState({ ar: "العصر", en: "Asr", time: "03:45 PM" });
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setCurrentTime(date.toLocaleTimeString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [lang]);

  // Format Date beautifully
  const getFormattedDate = () => {
    return new Date().toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Import / Export backup helpers
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
      JSON.stringify({ links, recipes, routines, shopping, tasks, ideas })
    );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `bloom_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.links) setLinks(parsed.links);
        if (parsed.recipes) setRecipes(parsed.recipes);
        if (parsed.routines) setRoutines(parsed.routines);
        if (parsed.shopping) setShopping(parsed.shopping);
        if (parsed.tasks) setTasks(parsed.tasks);
        if (parsed.ideas) setIdeas(parsed.ideas);
        alert(lang === "ar" ? "تم استيراد البيانات بنجاح!" : "Data imported successfully!");
      } catch (err) {
        alert(lang === "ar" ? "ملف غير صالح" : "Invalid backup file");
      }
    };
    reader.readAsText(file);
  };

  // Add Item actions
  const addLinkItem = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newLink.url.trim()) return;
    
    // Extract platform
    const isYoutube = /youtube\.com|youtu\.be/i.test(newLink.url);
    const isTiktok = /tiktok\.com/i.test(newLink.url);
    const platform = isYoutube ? "youtube" : isTiktok ? "tiktok" : "other";

    const item: LinkItem = {
      id: "link-" + Date.now(),
      title: newLink.title.trim() || t.linkPlaceholder,
      url: newLink.url.trim(),
      category: newLink.category,
      platform,
      addedAt: new Date().toISOString()
    };
    setLinks([item, ...links]);
    setNewLink({ title: "", url: "", category: "skin" });
  };

  const addRecipeItem = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newRecipe.title.trim()) return;
    const item: RecipeItem = {
      id: "recipe-" + Date.now(),
      title: newRecipe.title.trim(),
      ingredients: newRecipe.ingredients.trim() || t.ingredientsPlaceholder,
      steps: newRecipe.steps.trim() || t.stepsPlaceholder,
      category: newRecipe.category,
      notes: newRecipe.notes.trim() || undefined,
      addedAt: new Date().toISOString()
    };
    setRecipes([item, ...recipes]);
    setNewRecipe({ title: "", ingredients: "", steps: "", category: "face", notes: "" });
  };

  const addRoutineItem = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newRoutine.text.trim()) return;
    const item: RoutineItem = {
      id: "rout-" + Date.now(),
      type: newRoutine.type,
      category: newRoutine.category,
      text: newRoutine.text.trim(),
      isCompleted: false,
      streakCount: 0
    };
    setRoutines([...routines, item]);
    setNewRoutine({ text: "", type: "morning", category: "custom" });
  };

  const addShoppingItem = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newShop.title.trim()) return;
    const item: ShoppingItem = {
      id: "shop-" + Date.now(),
      title: newShop.title.trim(),
      isCompleted: false,
      category: newShop.category,
      addedAt: new Date().toISOString()
    };
    setShopping([item, ...shopping]);
    setNewShop({ title: "", category: "cosmetics" });
  };

  const addTaskItem = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    const item: TaskItem = {
      id: "task-" + Date.now(),
      title: newTask.title.trim(),
      priority: newTask.priority,
      isCompleted: false,
      addedAt: new Date().toISOString()
    };
    setTasks([item, ...tasks]);
    setNewTask({ title: "", priority: "medium" });
  };

  const addIdeaItem = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!newIdea.title.trim()) return;
    const item: IdeaItem = {
      id: "idea-" + Date.now(),
      title: newIdea.title.trim(),
      content: newIdea.content.trim(),
      category: newIdea.category.trim() || "General",
      addedAt: new Date().toISOString()
    };
    setIdeas([item, ...ideas]);
    setNewIdea({ title: "", content: "", category: "General" });
  };

  // Toggle & Deletion helpers
  const deleteItem = (category: "links" | "recipes" | "routines" | "shopping" | "tasks" | "ideas", id: string) => {
    if (category === "links") setLinks(links.filter(x => x.id !== id));
    if (category === "recipes") setRecipes(recipes.filter(x => x.id !== id));
    if (category === "routines") setRoutines(routines.filter(x => x.id !== id));
    if (category === "shopping") setShopping(shopping.filter(x => x.id !== id));
    if (category === "tasks") setTasks(tasks.filter(x => x.id !== id));
    if (category === "ideas") setIdeas(ideas.filter(x => x.id !== id));
  };

  const toggleShopping = (id: string) => {
    setShopping(shopping.map(x => x.id === id ? { ...x, isCompleted: !x.isCompleted } : x));
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(x => x.id === id ? { ...x, isCompleted: !x.isCompleted } : x));
  };

  const toggleRoutine = (id: string) => {
    setRoutines(routines.map(x => {
      if (x.id === id) {
        const nextCompleted = !x.isCompleted;
        return { 
          ...x, 
          isCompleted: nextCompleted,
          streakCount: nextCompleted ? x.streakCount + 1 : Math.max(0, x.streakCount - 1)
        };
      }
      return x;
    }));
  };

  // Client-side Heuristic Fallback for Offline / Netlify static hosting compatibility
  const getHeuristicFallback = (inputText: string) => {
    const lines = inputText.split("\n").map(l => l.trim()).filter(Boolean);
    const links: any[] = [];
    const recipes: any[] = [];
    const routines: any[] = [];
    const shopping: any[] = [];
    const tasks: any[] = [];
    const ideas: any[] = [];

    for (const line of lines) {
      const lower = line.toLowerCase();
      if (lower.startsWith("http") || lower.includes("youtube.com") || lower.includes("youtu.be") || lower.includes("tiktok.com")) {
        const isYoutube = lower.includes("youtube.com") || lower.includes("youtu.be");
        const isTiktok = lower.includes("tiktok.com");
        let category: 'skin' | 'body' | 'food' = "skin";
        if (lower.includes("اكل") || lower.includes("طعام") || lower.includes("food") || lower.includes("طبخ")) {
          category = "food";
        } else if (lower.includes("جسم") || lower.includes("body") || lower.includes("رياضة")) {
          category = "body";
        }
        links.push({
          title: line.replace(/https?:\/\/\S+/i, "").trim() || (lang === 'ar' ? 'فيديو عناية مضاف' : 'Added care video'),
          url: line.match(/https?:\/\/\S+/i)?.[0] || line,
          category,
          platform: isYoutube ? "youtube" : isTiktok ? "tiktok" : "other"
        });
      }
      else if (lower.includes("وصفة") || lower.includes("recipe") || lower.includes("خلطة")) {
        let category: 'hair' | 'face' | 'body' = "face";
        if (lower.includes("شعر") || lower.includes("hair")) {
          category = "hair";
        } else if (lower.includes("جسم") || lower.includes("body")) {
          category = "body";
        }
        recipes.push({
          title: line,
          ingredients: lang === 'ar' ? "المكونات حسب الوصفة" : "Ingredients as per recipe",
          steps: lang === 'ar' ? "الخطوات حسب الوصفة" : "Preparation instructions",
          category
        });
      }
      else if (lower.includes("روتين") || lower.includes("routine") || lower.includes("قرآن") || lower.includes("قران") || lower.includes("صلاة") || lower.includes("fajr") || lower.includes("أذكار") || lower.includes("اذكار")) {
        let rType: 'morning' | 'evening' | 'night' = "morning";
        if (lower.includes("مساء") || lower.includes("evening") || lower.includes("مغرب") || lower.includes("عصر")) {
          rType = "evening";
        } else if (lower.includes("ليل") || lower.includes("night") || lower.includes("قبل النوم") || lower.includes("عشاء")) {
          rType = "night";
        }

        let cat: 'quran' | 'azkar' | 'prayer' | 'custom' = "custom";
        if (lower.includes("قرآن") || lower.includes("قران") || lower.includes("quran")) {
          cat = "quran";
        } else if (lower.includes("أذكار") || lower.includes("اذكار") || lower.includes("azkar") || lower.includes("ذكر")) {
          cat = "azkar";
        } else if (lower.includes("صلاة") || lower.includes("prayer") || lower.includes("الفجر") || lower.includes("الظهر") || lower.includes("العصر") || lower.includes("المغرب") || lower.includes("العشاء")) {
          cat = "prayer";
        }

        routines.push({
          type: rType,
          category: cat,
          text: line
        });
      }
      else if (lower.includes("شراء") || lower.includes("اشتري") || lower.includes("buy") || lower.includes("مشتريات") || lower.includes("سوبرماركت") || lower.includes("صيدلية")) {
        shopping.push({
          title: line.replace(/شراء|اشتري|buy|مشتريات/gi, "").trim() || line,
          category: lower.includes("مكياج") || lower.includes("بشرة") || lower.includes("تجميل") || lower.includes("makeup") ? "cosmetics" : "general"
        });
      }
      else if (lower.includes("فكرة") || lower.includes("idea") || lower.includes("أفكر") || lower.includes("خاطرة")) {
        ideas.push({
          title: lang === 'ar' ? "فكرة ملهمة" : "Inspired Idea",
          content: line,
          category: "General"
        });
      }
      else {
        tasks.push({
          title: line,
          priority: lower.includes("مهم") || lower.includes("urgent") || lower.includes("ضروري") ? "high" : "medium"
        });
      }
    }

    return { links, recipes, routines, shopping, tasks, ideas };
  };

  // AI Classification Trigger
  const runAiClassification = async () => {
    if (!aiText.trim()) return;
    setIsAiLoading(true);
    setAiError("");
    setAiMessage("");
    setAiSource("");

    try {
      const response = await fetch("/api/classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: aiText })
      });

      if (!response.ok) {
        throw new Error("Failed to classify input via backend API");
      }

      const result = await response.json();
      const payload = result.data;
      setAiSource(result.source);
      processClassifiedPayload(payload);
      setAiMessage(t.aiSuccess);
      setAiText("");
    } catch (err: any) {
      console.warn("Backend API not found or failed, falling back to client-side heuristics (for Netlify/Offline support):", err);
      // Run custom client heuristics
      const payload = getHeuristicFallback(aiText);
      setAiSource("heuristics");
      processClassifiedPayload(payload);
      setAiMessage(t.aiSuccess);
      setAiText("");
    } finally {
      setIsAiLoading(false);
    }
  };

  const processClassifiedPayload = (payload: any) => {
    if (payload.links && payload.links.length > 0) {
      const transformed: LinkItem[] = payload.links.map((link: any) => ({
        ...link,
        id: "link-ai-" + Math.random().toString(36).substr(2, 9),
        addedAt: new Date().toISOString()
      }));
      setLinks(prev => [...transformed, ...prev]);
    }

    if (payload.recipes && payload.recipes.length > 0) {
      const transformed: RecipeItem[] = payload.recipes.map((recipe: any) => ({
        ...recipe,
        id: "recipe-ai-" + Math.random().toString(36).substr(2, 9),
        addedAt: new Date().toISOString()
      }));
      setRecipes(prev => [...transformed, ...prev]);
    }

    if (payload.routines && payload.routines.length > 0) {
      const transformed: RoutineItem[] = payload.routines.map((routine: any) => ({
        ...routine,
        id: "rout-ai-" + Math.random().toString(36).substr(2, 9),
        isCompleted: false,
        streakCount: 0
      }));
      setRoutines(prev => [...prev, ...transformed]);
    }

    if (payload.shopping && payload.shopping.length > 0) {
      const transformed: ShoppingItem[] = payload.shopping.map((item: any) => ({
        ...item,
        id: "shop-ai-" + Math.random().toString(36).substr(2, 9),
        isCompleted: false,
        addedAt: new Date().toISOString()
      }));
      setShopping(prev => [...transformed, ...prev]);
    }

    if (payload.tasks && payload.tasks.length > 0) {
      const transformed: TaskItem[] = payload.tasks.map((task: any) => ({
        ...task,
        id: "task-ai-" + Math.random().toString(36).substr(2, 9),
        isCompleted: false,
        addedAt: new Date().toISOString()
      }));
      setTasks(prev => [...transformed, ...prev]);
    }

    if (payload.ideas && payload.ideas.length > 0) {
      const transformed: IdeaItem[] = payload.ideas.map((idea: any) => ({
        ...idea,
        id: "idea-ai-" + Math.random().toString(36).substr(2, 9),
        addedAt: new Date().toISOString()
      }));
      setIdeas(prev => [...transformed, ...prev]);
    }
  };

  // Category Translation labels
  const getLinkCatLabel = (cat: LinkCategory) => {
    if (cat === "skin") return t.linkCatSkin;
    if (cat === "body") return t.linkCatBody;
    return t.linkCatFood;
  };

  const getRecipeCatLabel = (cat: RecipeCategory) => {
    if (cat === "hair") return t.recipeCatHair;
    if (cat === "face") return t.recipeCatFace;
    return t.recipeCatBody;
  };

  return (
    <div 
      className="min-h-screen bg-[#F0F2F6] font-sans text-slate-800 transition-all duration-300 pb-16" 
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/* Top Beautiful Navbar with high-contrast pastel feel */}
      <div className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-purple-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Brand Title with custom Arabesque/Modern visual theme */}
            <div className="flex items-center gap-3">
              <div id="ai-app-logo" className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#6C5CE7] to-[#A29BFE] flex items-center justify-center text-white font-bold shadow-md shadow-[#6C5CE7]/20">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-[#6C5CE7] tracking-tight flex items-center gap-2">
                  <span>{t.appTitle}</span>
                  <span className="text-[10px] font-bold bg-[#6C5CE7]/10 px-2 py-0.5 rounded text-[#6C5CE7]">BENTOHUB</span>
                </h1>
                <p className="text-slate-400 text-xs hidden sm:block">{t.appSubtitle}</p>
              </div>
            </div>

            {/* Quick Stats: Current Time, Bilingual Switcher, and Export options */}
            <div className="flex items-center gap-3">
              {/* Dynamic Clock Badge */}
              <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl text-xs text-slate-500 font-mono">
                <Clock className="w-3.5 h-3.5 text-[#6C5CE7]" />
                <span>{currentTime}</span>
              </div>

              {/* Language Switch Button */}
              <button 
                id="lang-switcher"
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="flex items-center gap-1.5 bg-[#6C5CE7]/10 hover:bg-[#6C5CE7]/20 transition text-[#6C5CE7] py-2 px-4 rounded-xl text-xs font-bold"
              >
                <Globe className="w-4 h-4" />
                <span>{t.switchLanguage}</span>
              </button>

              {/* Backup menu with beautiful discrete actions */}
              <div className="flex items-center gap-1">
                <button 
                  onClick={handleExport}
                  title={t.exportData}
                  className="p-2 bg-slate-100 hover:bg-slate-200 transition text-slate-600 rounded-xl"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                </button>
                <label 
                  title={t.importData}
                  className="p-2 bg-slate-100 hover:bg-slate-200 transition text-slate-600 rounded-xl cursor-pointer"
                >
                  <input 
                    type="file" 
                    accept=".json" 
                    onChange={handleImport} 
                    className="hidden" 
                  />
                  <Layers className="w-4 h-4" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Welcome banner - Soft animated color canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100 rounded-3xl p-6 sm:p-8 shadow-sm border border-white/60 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
              {lang === "ar" ? "أهلاً بكِ في منرلكِ المشرق ✨" : "Welcome to your Glowing Haven ✨"}
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-xl font-medium">
              {lang === "ar" 
                ? "ألقي بنصوصك عشوائياً في المصنف الذكي المشفّر، أو تجمّلي بتفقد روتينات الأذكار والجمال ووصفات العناية المنظّمة بالبينتو جافا." 
                : "Dump thoughts into the Smart AI Organizer, or maintain your elegant checklist of beauty recipes, Quran, and tasks."}
            </p>
            <div className="text-xs text-purple-700 font-semibold mt-3 bg-white/60 inline-block px-3 py-1 rounded-full border border-purple-200">
              {getFormattedDate()}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setActiveTab("dashboard")} 
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition ${activeTab === 'dashboard' ? 'bg-[#6C5CE7] text-white hover:bg-[#5b4cc4]' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              {lang === "ar" ? "لوحة التحكم (بينتو)" : "Dashboard (Bento)"}
            </button>
            <button 
              onClick={() => setActiveTab("ai")} 
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shadow-sm transition flex items-center gap-1.5 ${activeTab === 'ai' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100/80'}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.tabRandom}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex items-center overflow-x-auto no-scrollbar gap-2 pb-2">
          {[
            { id: "dashboard", label: lang === "ar" ? "الرئيسية" : "Home", icon: Layers },
            { id: "links", label: t.tabLinks, icon: Youtube },
            { id: "recipes", label: t.tabRecipes, icon: Heart },
            { id: "routines", label: t.tabRoutines, icon: Smile },
            { id: "shopping", label: t.tabShopping, icon: ShoppingBag },
            { id: "tasks", label: t.tabTasks, icon: CheckCircle },
            { id: "ideas", label: t.tabIdeas, icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition whitespace-nowrap border ${
                  isSelected 
                    ? "bg-[#1E1E1E] text-white border-[#1E1E1E] shadow-sm" 
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-purple-400" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* ==================== 1. MASTER BENTO GRID DASHBOARD ==================== */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-12 gap-4 lg:gap-6 auto-rows-auto">
            
            {/* Box A: Smart AI Organiser (Brain Input Area) - Large Span */}
            <div className="col-span-12 md:col-span-8 bg-gradient-to-br from-indigo-900 to-purple-800 text-white rounded-3xl p-6 shadow-md border border-indigo-950 flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-2 bg-indigo-500/20 rounded-xl">
                      <Sparkles className="w-5 h-5 text-indigo-300" />
                    </span>
                    <h2 className="text-xl font-bold tracking-tight">{t.aiTitle}</h2>
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full border border-yellow-500/30">
                    {lang === "ar" ? "مساعد فوري" : "Instant Assistant"}
                  </span>
                </div>
                <p className="text-indigo-200 text-xs mt-1 mb-4 leading-relaxed max-w-2xl">
                  {t.aiDesc}
                </p>
                
                {/* Textarea for dump input */}
                <textarea
                  value={aiText}
                  onChange={(e) => setAiText(e.target.value)}
                  placeholder={t.aiPlaceholder}
                  rows={4}
                  className="w-full bg-white/10 hover:bg-white/15 focus:bg-white/20 transition-all rounded-2xl p-4 text-xs font-medium text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent font-sans resize-none"
                />
              </div>

              {/* Status messages & Trigger button */}
              <div className="mt-4 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 pt-2">
                <div className="text-xs">
                  {isAiLoading && (
                    <div className="flex items-center gap-2 text-indigo-300 font-semibold">
                      <div className="w-2 h-2 rounded-full bg-white animate-ping"></div>
                      <span>{t.aiAnalyzing}</span>
                    </div>
                  )}
                  {aiError && (
                    <div className="flex items-center gap-1.5 text-red-300 font-bold bg-red-950/40 p-2 rounded-xl border border-red-500/20">
                      <AlertCircle className="w-4 h-4" />
                      <span>{aiError}</span>
                    </div>
                  )}
                  {aiMessage && (
                    <div className="flex items-center gap-1.5 text-green-300 font-bold bg-green-950/40 p-2 rounded-xl border border-green-500/20">
                      <Check className="w-4 h-4" />
                      <span>{aiMessage}</span>
                    </div>
                  )}
                  {!isAiLoading && !aiError && !aiMessage && (
                    <span className="text-white/40">{t.aiNoResults}</span>
                  )}
                </div>

                <div className="flex items-center gap-2 self-end">
                  {aiSource && (
                    <span className="text-[10px] bg-white/10 px-2 py-1 rounded-lg text-slate-300 font-semibold block">
                      {aiSource === "gemini" ? t.aiSourceGemini : t.aiSourceHeuristic}
                    </span>
                  )}
                  <button
                    onClick={runAiClassification}
                    disabled={isAiLoading || !aiText.trim()}
                    className="bg-white text-indigo-900 hover:bg-indigo-50 transition px-5 py-3 rounded-2xl text-xs font-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-950/20"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-700 animate-pulse" />
                    <span>{t.aiButton}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Box B: Daily Spiritual & Beauty Rituals - Mid Height, High Contrast Dark theme */}
            <div className="col-span-12 md:col-span-4 bg-[#1E1E1E] text-white rounded-3xl p-6 shadow-lg flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-white uppercase tracking-wider">{lang === "ar" ? "ركن طمأنينة وروتين" : "Spiritual Daily Rituals"}</h2>
                    <p className="text-xs text-slate-400 mt-0.5">{lang === "ar" ? "قرآن، أذكار، صلاة وعناية" : "Combining Quran, Azkar, and glow habits"}</p>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-3 py-1 rounded-full border border-emerald-500/30">
                    {lang === "ar" ? "تتبع الالتزام" : "Routine Sync"}
                  </span>
                </div>

                {/* Light preview of the next 3 items to complete */}
                <div className="space-y-2 mt-4 max-h-[140px] overflow-y-auto no-scrollbar">
                  {routines.slice(0, 3).map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => toggleRoutine(item.id)}
                      className={`p-2.5 rounded-xl cursor-pointer flex items-center gap-2 border transition ${
                        item.isCompleted 
                          ? "bg-white/5 border-white/10 line-through text-slate-500" 
                          : "bg-white/10 hover:bg-white/15 border-white/20 text-slate-200"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        item.isCompleted ? "bg-[#6C5CE7] border-[#6C5CE7]" : "border-slate-400"
                      }`}>
                        {item.isCompleted && <Check className="w-2.5 h-2.5 text-white" />}
                      </div>
                      <span className="text-xs truncate font-medium">{item.text}</span>
                    </div>
                  ))}
                  {routines.length === 0 && (
                    <p className="text-xs text-slate-500 italic mt-2">{t.emptyState}</p>
                  )}
                </div>
              </div>

              <button 
                onClick={() => setActiveTab("routines")}
                className="mt-4 w-full py-2.5 bg-slate-800 hover:bg-slate-700 transition rounded-xl text-xs font-bold text-slate-300 text-center"
              >
                {lang === "ar" ? "إدارة جداول الروتين 👈" : "Manage Routines 👈"}
              </button>
            </div>

            {/* Box C: Video Vault & Collections (Links) */}
            <div className="col-span-12 md:col-span-5 lg:col-span-4 bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-800">{lang === "ar" ? "مخزن ومجموعات الفيديوهات" : "Beauty & Wellness Vault"}</h3>
                    <p className="text-xs text-slate-400">{lang === "ar" ? "روابط تيك توك ويوتيوب" : "Saved TikTok & YouTube clips"}</p>
                  </div>
                  <span className="text-[10px] font-bold bg-[#FF0050]/10 text-[#FF0050] px-2 py-0.5 rounded-full">
                    TikTok / YT
                  </span>
                </div>

                <div className="space-y-2 mt-4 max-h-[160px] overflow-y-auto no-scrollbar">
                  {links.slice(0, 3).map((item) => (
                    <a 
                      key={item.id} 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2.5 bg-slate-50 hover:bg-purple-50 hover:border-purple-200 transition-all rounded-xl flex items-center justify-between border border-slate-100 text-xs font-medium"
                    >
                      <div className="flex items-center gap-2">
                        {item.platform === "youtube" ? (
                          <div className="text-red-500 font-bold flex items-center justify-center bg-red-50 px-1.5 py-0.5 rounded">YT</div>
                        ) : item.platform === "tiktok" ? (
                          <div className="text-black font-bold flex items-center justify-center bg-slate-200 px-1.5 py-0.5 rounded">TT</div>
                        ) : (
                          <div className="text-slate-500 font-bold flex items-center justify-center bg-slate-100 px-1.5 py-0.5 rounded">Link</div>
                        )}
                        <span className="text-slate-700 font-semibold truncate max-w-[140px] sm:max-w-[180px]">{item.title}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </a>
                  ))}
                  {links.length === 0 && (
                    <p className="text-xs text-slate-400 italic">{t.emptyState}</p>
                  )}
                </div>
              </div>

              <button 
                onClick={() => setActiveTab("links")} 
                className="mt-4 w-full py-2.5 bg-purple-50 hover:bg-purple-100/80 text-purple-700 transition rounded-xl text-xs font-bold text-center border border-dashed border-purple-200"
              >
                + {lang === "ar" ? "إضافة أو تصفح الروابط" : "Add / Browse Video Links"}
              </button>
            </div>

            {/* Box D: Beautiful Self Care Recipes (Hair & Skin) */}
            <div className="col-span-12 md:col-span-7 lg:col-span-5 bg-gradient-to-br from-[#6C5CE7] to-[#A29BFE] rounded-3xl p-5 text-white shadow-md flex flex-col justify-between min-h-[320px]">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold">{t.recipesTitle}</h3>
                    <p className="text-xs text-purple-100 mt-0.5">{lang === "ar" ? "مكونات طبيعية خالية من الكيماويات" : "Organic homemade cosmetic remedies"}</p>
                  </div>
                  <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold">100% {lang === "ar" ? "طبيعي" : "Natural"}</span>
                </div>

                {/* Grid preview of categories */}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[
                    { cat: "hair", label: lang === "ar" ? "الشعر" : "Hair", icon: Utensils },
                    { cat: "face", label: lang === "ar" ? "الوجه" : "Face", icon: Smile },
                    { cat: "body", label: lang === "ar" ? "الجسم" : "Body", icon: Heart }
                  ].map((elem) => {
                    const count = recipes.filter(x => x.category === elem.cat).length;
                    return (
                      <div key={elem.cat} className="bg-white/10 rounded-2xl p-3 flex flex-col items-center justify-center border border-white/10 text-center">
                        <span className="text-xl">
                          {elem.cat === 'hair' ? '🌿' : elem.cat === 'face' ? '🌸' : '🧴'}
                        </span>
                        <p className="text-xs font-bold mt-1">{elem.label}</p>
                        <p className="text-[10px] opacity-75 mt-0.5">{count} {lang === "ar" ? "وصفات" : "Recipes"}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Displaying one highlighting recipe name */}
                {recipes.length > 0 && (
                  <div className="mt-4 p-2 bg-white/15 rounded-xl border border-white/10 text-xs">
                    <span className="font-semibold block truncate">🪄 {recipes[0].title}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <button 
                  onClick={() => setActiveTab("recipes")}
                  className="w-full py-2.5 bg-white text-[#6C5CE7] hover:bg-slate-50 transition rounded-xl text-xs font-extrabold text-center"
                >
                  {lang === "ar" ? "تصفح كتالوج الوصفات" : "View Recipe Catalog"}
                </button>
              </div>
            </div>

            {/* Box E: Tasks & Shopping Checklist - Compact Spans */}
            <div className="col-span-12 md:col-span-12 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
              
              {/* Box E1: Shopping items quick snapshot */}
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between min-h-[150px]">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-bold text-slate-800">{t.tabShopping}</h3>
                    <ShoppingBag className="w-4 h-4 text-[#6C5CE7]" />
                  </div>
                  <div className="space-y-1.5 overflow-y-auto no-scrollbar max-h-[80px]">
                    {shopping.slice(0, 2).map((item) => (
                      <div key={item.id} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${item.isCompleted ? "bg-[#6C5CE7]" : ""}`}>
                          {item.isCompleted && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <span className={`truncate ${item.isCompleted ? "line-through text-slate-400" : "font-medium"}`}>{item.title}</span>
                      </div>
                    ))}
                    {shopping.length === 0 && (
                      <p className="text-[10px] text-slate-400 italic">{t.emptyState}</p>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab("shopping")}
                  className="w-full text-center text-xs text-[#6C5CE7] font-bold hover:underline py-1 mt-2 border-t border-slate-100 pt-2"
                >
                  {lang === "ar" ? "سلة مشترياتي 🛒" : "My Shopping Bag ▸"}
                </button>
              </div>

              {/* Box E2: Task items quick snapshot */}
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col justify-between min-h-[150px]">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-bold text-slate-800">{t.tabTasks}</h3>
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="space-y-1.5 overflow-y-auto no-scrollbar max-h-[80px]">
                    {tasks.slice(0, 2).map((item) => (
                      <div key={item.id} className="flex items-center gap-1.5 text-xs text-slate-700">
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${item.isCompleted ? "bg-emerald-500" : ""}`}>
                          {item.isCompleted && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <span className={`truncate ${item.isCompleted ? "line-through text-slate-400" : "font-medium"}`}>{item.title}</span>
                      </div>
                    ))}
                    {tasks.length === 0 && (
                      <p className="text-[10px] text-slate-400 italic">{t.emptyState}</p>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab("tasks")}
                  className="w-full text-center text-xs text-emerald-600 font-bold hover:underline py-1 mt-2 border-t border-slate-100 pt-2"
                >
                  {lang === "ar" ? "قائمة المهام الكاملة ✔️" : "Full Task Manager ▸"}
                </button>
              </div>

            </div>

            {/* Box F: Ideas Board & Brainstorming Yard */}
            <div className="col-span-12 bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-stretch gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="p-1.5 bg-yellow-50 text-yellow-600 rounded-lg">
                    <FileText className="w-5 h-5 text-yellow-500" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-800">{t.ideasTitle}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
                  {t.ideasDesc}
                </p>

                {/* Quick list of ideas */}
                <div className="space-y-3 mt-4 max-h-[120px] overflow-y-auto pr-2">
                  {ideas.slice(0, 2).map((idea) => (
                    <div key={idea.id} className="p-3 bg-yellow-50/50 rounded-2xl border border-yellow-100/80">
                      <h4 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                        <span>{idea.title}</span>
                        <span className="text-[9px] bg-white px-2 py-0.5 rounded-full text-slate-400 font-mono">{idea.category}</span>
                      </h4>
                      <p className="text-[11px] text-slate-600 mt-1 truncate">{idea.content}</p>
                    </div>
                  ))}
                  {ideas.length === 0 && (
                    <p className="text-xs text-slate-400 italic">{t.emptyState}</p>
                  )}
                </div>
              </div>

              {/* Creative Input Area for Ideas */}
              <form onSubmit={addIdeaItem} className="w-full md:w-1/3 bg-slate-50/80 p-4 rounded-2xl border border-slate-100 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-700 mb-2">{t.ideaAddTitle}</h4>
                  <input
                    type="text"
                    required
                    placeholder={t.ideaTitlePlaceholder}
                    value={newIdea.title}
                    onChange={(e) => setNewIdea({ ...newIdea, title: e.target.value })}
                    className="w-full bg-white text-xs p-2 rounded-lg border border-slate-200 outline-none focus:ring-1 focus:ring-purple-400 mb-2 font-medium"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder={t.ideaContentPlaceholder}
                    value={newIdea.content}
                    onChange={(e) => setNewIdea({ ...newIdea, content: e.target.value })}
                    className="w-full bg-white text-xs p-2 rounded-lg border border-slate-200 outline-none focus:ring-1 focus:ring-purple-400 resize-none font-medium"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full mt-3 bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white font-bold py-2 rounded-xl text-xs transition"
                >
                  {t.add}
                </button>
              </form>
            </div>

          </div>
        )}


        {/* ==================== 2. AI AUTO-ORGANIZER TAB ==================== */}
        {activeTab === "ai" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-indigo-700 animate-spin-slow" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-850">{t.aiTitle}</h2>
                <p className="text-xs text-slate-400">{lang === "ar" ? "قوة الذكاء الاصطناعي لترتيب حياتك وعنايتك" : "Let the AI automatically structure chaos"}</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 mb-4 leading-relaxed bg-[#F8F9FA] p-4 rounded-2xl border border-slate-100">
              {t.aiDesc}
            </p>

            <textarea
              rows={8}
              value={aiText}
              onChange={(e) => setAiText(e.target.value)}
              placeholder={t.aiPlaceholder}
              className="w-full bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-sm p-4 rounded-2xl border border-slate-200 outline-none focus:ring-2 focus:ring-[#6C5CE7] focus:border-transparent transition-all font-sans"
            />

            <div className="mt-4 flex flex-col md:flex-row justify-between items-center gap-4 pt-2">
              <div className="text-xs">
                {isAiLoading && <p className="text-[#6C5CE7] font-bold animate-pulse">{t.aiAnalyzing}</p>}
                {aiError && <p className="text-red-500 font-semibold">{aiError}</p>}
                {aiMessage && <p className="text-emerald-600 font-bold">{aiMessage}</p>}
              </div>

              <button
                onClick={runAiClassification}
                disabled={isAiLoading || !aiText.trim()}
                className="w-full md:w-auto px-6 py-3.5 bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white font-extrabold text-xs rounded-xl shadow-md transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-pink-300" />
                <span>{t.aiButton}</span>
              </button>
            </div>

            {/* Quick pre-made samples for testing */}
            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">{lang === "ar" ? "نصوص تجريبية سريعة (انقر للنسخ)" : "Quick Demo Prompts (Click to test)"}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  {
                    title: lang === "ar" ? "تجربة روتين الفجر وشراء الزيوت" : "Spiritual Routine + Skincare Buy",
                    text: lang === "ar" 
                      ? "أريد الالتزام بصلاة الضحى والقرءان صباحاً، ويجب شراء مستحضر تجميل واقي شمس مع فكرة لافتتاح قناة عناية، وهذا الرابط مميز جدا للبشرة https://www.youtube.com/watch?v=123"
                      : "I want to read Quran tomorrow, buy a lavender moisturizing cream, and check out this cool face care video https://www.tiktok.com/tag/skincare"
                  },
                  {
                    title: lang === "ar" ? "تجربة وصفة الشعر والقهوة" : "Organic Recipe & Hair treatment",
                    text: lang === "ar"
                      ? "وصفة جديدة للشعر: نخلط فصوص الثوم مع زيت خروع ونقطره قبل النوم على الفروة. ويجب شراء زيت الخروع وعسل طبيعي."
                      : "Recipe for glowing hair: Blend 2 eggs with avocado and coconut oil. Apply for 30 minutes. Need to buy organic avocado."
                  }
                ].map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAiText(sample.text)}
                    className="p-3 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 hover:bg-indigo-50 transition text-left text-xs text-slate-600 flex flex-col justify-between"
                  >
                    <span className="font-bold text-indigo-900 block mb-1">💡 {sample.title}</span>
                    <span className="line-clamp-2 italic">{sample.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* ==================== 3. LINKS & VIDEOS TAB ==================== */}
        {activeTab === "links" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">{t.linksTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{t.linksDesc}</p>
              </div>

              {/* Sub-filters for categories */}
              <div className="flex gap-2 bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
                {["all", "skin", "body", "food"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setLinkFilter(category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                      linkFilter === category ? "bg-white text-slate-850 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {category === "all" ? t.all : category === "skin" ? t.linkCatSkin : category === "body" ? t.linkCatBody : t.linkCatFood}
                  </button>
                ))}
              </div>
            </div>

            {/* Link Entry Form */}
            <form onSubmit={addLinkItem} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.title}</label>
                <input
                  type="text"
                  required
                  placeholder="E.g., 5 min anti-againg yoga / ماسك شد البشرة الكوري"
                  value={newLink.title}
                  onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-250 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.linkUrl}</label>
                <input
                  type="url"
                  required
                  placeholder={t.linkPlaceholder}
                  value={newLink.url}
                  onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-250 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.category}</label>
                <select
                  value={newLink.category}
                  onChange={(e) => setNewLink({ ...newLink, category: e.target.value as LinkCategory })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-250 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                >
                  <option value="skin">{t.linkCatSkin}</option>
                  <option value="body">{t.linkCatBody}</option>
                  <option value="food">{t.linkCatFood}</option>
                </select>
              </div>

              <div className="md:col-span-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow-sm"
                >
                  + {t.add}
                </button>
              </div>
            </form>

            {/* Links output list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {links
                .filter(x => linkFilter === "all" || x.category === linkFilter)
                .map((item) => (
                  <div key={item.id} className="bg-slate-50/50 hover:bg-slate-50 transition p-4 rounded-2xl border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 uppercase tracking-tight">
                          {getLinkCatLabel(item.category)}
                        </span>
                        
                        {item.platform === "youtube" ? (
                          <span className="text-[10px] font-black bg-red-100 text-red-600 px-2 py-0.5 rounded">YOUTUBE</span>
                        ) : item.platform === "tiktok" ? (
                          <span className="text-[10px] font-black bg-slate-800 text-white px-2 py-0.5 rounded">TIKTOK</span>
                        ) : (
                          <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">CLIP</span>
                        )}
                      </div>

                      <h3 className="text-xs font-bold text-slate-800 leading-tight line-clamp-2 mb-3 mt-1">{item.title}</h3>
                    </div>

                    <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#6C5CE7] hover:underline font-bold flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{lang === "ar" ? "شاهد الفيديو ↗" : "Watch Video ↗"}</span>
                      </a>

                      <button
                        onClick={() => deleteItem("links", item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition rounded-lg hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

              {links.filter(x => linkFilter === "all" || x.category === linkFilter).length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <p className="text-slate-400 text-xs italic">{t.emptyState}</p>
                </div>
              )}
            </div>
          </div>
        )}


        {/* ==================== 4. RECIPES TAB ==================== */}
        {activeTab === "recipes" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">{t.recipesTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{t.recipesDesc}</p>
              </div>

              {/* Sub-filters for categories */}
              <div className="flex gap-2 bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
                {["all", "hair", "face", "body"].map((category) => (
                  <button
                    key={category}
                    onClick={() => setRecipeFilter(category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                      recipeFilter === category ? "bg-white text-slate-850 shadow-sm" : "text-slate-500 hover:text-slate-850"
                    }`}
                  >
                    {category === "all" ? t.all : category === "hair" ? t.recipeCatHair : category === "face" ? t.recipeCatFace : t.recipeCatBody}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipe entry Form */}
            <form onSubmit={addRecipeItem} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-650 mb-1 block">{t.title}</label>
                <input
                  type="text"
                  required
                  placeholder="E.g., Rosemary & Tea Tree Serum / خلطة السيروم والكركديه لتثبيت اللون"
                  value={newRecipe.title}
                  onChange={(e) => setNewRecipe({ ...newRecipe, title: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1 block">{t.category}</label>
                <select
                  value={newRecipe.category}
                  onChange={(e) => setNewRecipe({ ...newRecipe, category: e.target.value as RecipeCategory })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                >
                  <option value="hair">{t.recipeCatHair}</option>
                  <option value="face">{t.recipeCatFace}</option>
                  <option value="body">{t.recipeCatBody}</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1 block">{t.ingredients}</label>
                <textarea
                  rows={3}
                  required
                  value={newRecipe.ingredients}
                  onChange={(e) => setNewRecipe({ ...newRecipe, ingredients: e.target.value })}
                  placeholder={t.ingredientsPlaceholder}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7] resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1 block">{t.steps}</label>
                <textarea
                  rows={3}
                  required
                  value={newRecipe.steps}
                  onChange={(e) => setNewRecipe({ ...newRecipe, steps: e.target.value })}
                  placeholder={t.stepsPlaceholder}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7] resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1 block">{t.notes}</label>
                <textarea
                  rows={3}
                  value={newRecipe.notes}
                  onChange={(e) => setNewRecipe({ ...newRecipe, notes: e.target.value })}
                  placeholder={t.notesPlaceholder}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7] resize-none"
                />
              </div>

              <div className="md:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow-sm"
                >
                  + {t.add}
                </button>
              </div>
            </form>

            {/* Recipe output list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recipes
                .filter(x => recipeFilter === "all" || x.category === recipeFilter)
                .map((item) => (
                  <div key={item.id} className="bg-slate-50/50 hover:bg-slate-50 transition p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-700">
                          {getRecipeCatLabel(item.category)}
                        </span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => deleteItem("recipes", item.id)}
                            className="p-1 text-slate-400 hover:text-red-500 transition rounded hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-slate-850 mb-2 leading-tight">{item.title}</h3>
                      
                      <div className="mt-2 space-y-2">
                        <div>
                          <span className="text-[10px] font-bold text-slate-600 block uppercase tracking-wider">{t.ingredients}</span>
                          <p className="text-xs text-slate-600 mt-0.5 whitespace-pre-wrap font-medium">{item.ingredients}</p>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-600 block uppercase tracking-wider">{t.steps}</span>
                          <p className="text-xs text-slate-600 mt-0.5 whitespace-pre-wrap font-medium">{item.steps}</p>
                        </div>
                        {item.notes && (
                          <div className="bg-purple-50/50 p-2.5 rounded-xl border border-purple-100">
                            <span className="text-[9px] font-bold text-purple-600 block uppercase tracking-wider">{t.notes}</span>
                            <p className="text-xs text-purple-700 mt-0.5">{item.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

              {recipes.filter(x => recipeFilter === "all" || x.category === recipeFilter).length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <p className="text-slate-400 text-xs italic">{t.emptyState}</p>
                </div>
              )}
            </div>
          </div>
        )}


        {/* ==================== 5. ROUTINES TAB ==================== */}
        {activeTab === "routines" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">{t.routinesTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{t.routinesDesc}</p>
              </div>

              {/* Sub-filters for schedules */}
              <div className="flex gap-2 bg-slate-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
                {(["all", "morning", "evening", "night"] as const).map((rType) => (
                  <button
                    key={rType}
                    onClick={() => setRoutineFilter(rType)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                      routineFilter === rType ? "bg-white text-slate-850 shadow-sm" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {rType === "all" ? t.all : rType === "morning" ? t.routineMorning : rType === "evening" ? t.routineEvening : t.routineNight}
                  </button>
                ))}
              </div>
            </div>

            {/* Routine entry form */}
            <form onSubmit={addRoutineItem} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <div>
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.title}</label>
                <input
                  type="text"
                  required
                  placeholder={t.habitPlaceholder}
                  value={newRoutine.text}
                  onChange={(e) => setNewRoutine({ ...newRoutine, text: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{lang === "ar" ? "الفترة الزمنية" : "Time of Day"}</label>
                <select
                  value={newRoutine.type}
                  onChange={(e) => setNewRoutine({ ...newRoutine, type: e.target.value as RoutineType })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                >
                  <option value="morning">{t.routineMorning}</option>
                  <option value="evening">{t.routineEvening}</option>
                  <option value="night">{t.routineNight}</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.category}</label>
                <select
                  value={newRoutine.category}
                  onChange={(e) => setNewRoutine({ ...newRoutine, category: e.target.value as RoutineSubCategory })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                >
                  <option value="quran">{t.rtQuran}</option>
                  <option value="azkar">{t.rtAzkar}</option>
                  <option value="prayer">{t.rtPrayer}</option>
                  <option value="custom">{t.rtCustom}</option>
                </select>
              </div>

              <div className="md:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow-sm"
                >
                  + {t.addHabit}
                </button>
              </div>
            </form>

            {/* Staggered lists by schedule blocks */}
            <div className="space-y-8">
              {(["morning", "evening", "night"] as const)
                .filter(rType => routineFilter === "all" || rType === routineFilter)
                .map((rType) => {
                  const filtered = routines.filter(x => x.type === rType);
                  const isAllDone = filtered.length > 0 && filtered.every(x => x.isCompleted);
                  return (
                    <div key={rType} className="border-b border-slate-100 last:border-b-0 pb-6 last:pb-0">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${
                            rType === 'morning' ? 'bg-orange-400' : rType === 'evening' ? 'bg-indigo-400' : 'bg-slate-700'
                          }`}></span>
                          <span>{rType === "morning" ? t.routineMorning : rType === "evening" ? t.routineEvening : t.routineNight}</span>
                          <span className="text-xs font-normal text-slate-400">({filtered.length})</span>
                        </h3>
                        {isAllDone && (
                          <span className="text-[10px] font-black bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                            ✨ {t.allCompleted}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filtered.map((item) => (
                          <div 
                            key={item.id} 
                            className={`p-3 rounded-2xl flex items-center justify-between border cursor-pointer transition ${
                              item.isCompleted 
                                ? "bg-slate-50 border-slate-200 line-through text-slate-400" 
                                : "bg-white hover:bg-slate-50 border-slate-200"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 flex-1 min-w-0" onClick={() => toggleRoutine(item.id)}>
                              {/* Custom checkbox */}
                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                item.isCompleted ? "bg-[#6C5CE7] border-[#6C5CE7]" : "border-slate-300 bg-white"
                              }`}>
                                {item.isCompleted && <Check className="w-2.5 h-2.5 text-white" />}
                              </div>
                              
                              <div className="truncate pr-1">
                                <span className="text-xs font-semibold block truncate text-slate-800">{item.text}</span>
                                <span className="text-[9px] text-[#6C5CE7] bg-[#6C5CE7]/10 px-1.5 py-0.5 rounded-md mt-1 inline-block">
                                  {item.category === "quran" ? t.rtQuran : item.category === "azkar" ? t.rtAzkar : item.category === "prayer" ? t.rtPrayer : t.rtCustom}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {/* Streak Counter */}
                              <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 font-mono text-[10px] font-bold">
                                <Flame className="w-3 h-3 text-orange-500 shrink-0" />
                                <span>{item.streakCount}</span>
                              </div>

                              <button
                                onClick={() => deleteItem("routines", item.id)}
                                className="p-1 text-slate-350 hover:text-red-500 transition rounded"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                        {filtered.length === 0 && (
                          <p className="text-xs text-slate-400 italic py-1 col-span-full">{t.emptyState}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}


        {/* ==================== 6. SHOPPING TAB ==================== */}
        {activeTab === "shopping" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">{t.shoppingTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{t.shoppingDesc}</p>
              </div>
            </div>

            {/* Shopping Item form */}
            <form onSubmit={addShoppingItem} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.title}</label>
                <input
                  type="text"
                  required
                  placeholder={t.shoppingPlaceholder}
                  value={newShop.title}
                  onChange={(e) => setNewShop({ ...newShop, title: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.category}</label>
                <select
                  value={newShop.category}
                  onChange={(e) => setNewShop({ ...newShop, category: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                >
                  <option value="cosmetics">{t.shopCatCosmetics}</option>
                  <option value="grocery">{t.shopCatGrocery}</option>
                  <option value="general">{t.shopCatGeneral}</option>
                </select>
              </div>

              <div className="md:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow-sm"
                >
                  + {t.add}
                </button>
              </div>
            </form>

            {/* Output lists of toBuy vs purchased */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* To Buy Column */}
              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-3 border-b border-slate-150 pb-2">
                  🛍️ {t.toBuy} ({shopping.filter(x => !x.isCompleted).length})
                </h3>
                <div className="space-y-2">
                  {shopping
                    .filter(x => !x.isCompleted)
                    .map((item) => (
                      <div key={item.id} className="p-3 bg-slate-50/50 hover:bg-slate-50 transition rounded-2xl border border-slate-200/60 flex items-center justify-between">
                        <div className="flex items-center gap-3" onClick={() => toggleShopping(item.id)}>
                          <div className="w-4 h-4 rounded border border-slate-300 bg-white flex items-center justify-center cursor-pointer"></div>
                          <div>
                            <span className="text-xs font-semibold text-slate-800">{item.title}</span>
                            <span className="text-[9px] text-slate-400 block font-bold font-mono">
                              {item.category === 'cosmetics' ? t.shopCatCosmetics : item.category === 'grocery' ? t.shopCatGrocery : t.shopCatGeneral}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => deleteItem("shopping", item.id)}
                          className="p-1 text-slate-350 hover:text-red-500 transition rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  {shopping.filter(x => !x.isCompleted).length === 0 && (
                    <p className="text-xs text-slate-400 italic">{t.emptyState}</p>
                  )}
                </div>
              </div>

              {/* Purchased Column */}
              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-3 border-b border-slate-150 pb-2">
                  ✅ {t.purchased} ({shopping.filter(x => x.isCompleted).length})
                </h3>
                <div className="space-y-2">
                  {shopping
                    .filter(x => x.isCompleted)
                    .map((item) => (
                      <div key={item.id} className="p-3 bg-slate-50 border border-transparent rounded-2xl flex items-center justify-between opacity-70">
                        <div className="flex items-center gap-3" onClick={() => toggleShopping(item.id)}>
                          <div className="w-4 h-4 rounded bg-[#6C5CE7] text-white flex items-center justify-center cursor-pointer">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-xs font-semibold text-slate-700 line-through">{item.title}</span>
                            <span className="text-[9px] text-slate-400 block font-mono">{item.category}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => deleteItem("shopping", item.id)}
                          className="p-1 text-slate-350 hover:text-red-500 transition rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  {shopping.filter(x => x.isCompleted).length === 0 && (
                    <p className="text-xs text-slate-400 italic">{t.emptyState}</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}


        {/* ==================== 7. TASKS TAB ==================== */}
        {activeTab === "tasks" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">{t.tasksTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{t.tasksDesc}</p>
              </div>
            </div>

            {/* Task Entry form */}
            <form onSubmit={addTaskItem} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-650 mb-1.5 block">{t.title}</label>
                <input
                  type="text"
                  required
                  placeholder={t.taskPlaceholder}
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#6C5CE7] mb-1.5 block">{t.priority}</label>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as TaskPriority })}
                  className="w-full bg-white text-xs p-3 rounded-xl border border-slate-200 outline-none focus:ring-1 focus:ring-[#6C5CE7]"
                >
                  <option value="high">{t.high}</option>
                  <option value="medium">{t.medium}</option>
                  <option value="low">{t.low}</option>
                </select>
              </div>

              <div className="md:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#6C5CE7] hover:bg-[#5b4cc4] text-white text-xs font-bold px-6 py-2.5 rounded-xl transition shadow-sm"
                >
                  + {t.add}
                </button>
              </div>
            </form>

            <div className="space-y-2">
              {tasks.map((item) => (
                <div 
                  key={item.id} 
                  className={`p-3.5 rounded-2xl border flex items-center justify-between transition ${
                    item.isCompleted 
                      ? "bg-slate-50 border-slate-150 text-slate-400 line-through" 
                      : "bg-white hover:bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3" onClick={() => toggleTask(item.id)}>
                    <div className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer ${
                      item.isCompleted ? "bg-[#6C5CE7] border-[#6C5CE7]" : "border-slate-300 bg-white"
                    }`}>
                      {item.isCompleted && <Check className="w-2.5 h-2.5 text-white" />}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-800">{item.title}</span>
                      <span className={`text-[9px] font-bold block mt-0.5 ${
                        item.priority === 'high' ? 'text-red-500' : item.priority === 'medium' ? 'text-amber-500' : 'text-slate-400'
                      }`}>
                        {item.priority === 'high' ? t.high : item.priority === 'medium' ? t.medium : t.low}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteItem("tasks", item.id)}
                    className="p-1.5 text-slate-350 hover:text-red-500 transition rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {tasks.length === 0 && (
                <p className="text-xs text-slate-400 italic text-center py-6">{t.emptyState}</p>
              )}
            </div>
          </div>
        )}


        {/* ==================== 8. IDEAS TAB ==================== */}
        {activeTab === "ideas" && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">{t.ideasTitle}</h2>
                <p className="text-xs text-slate-400 mt-1">{t.ideasDesc}</p>
              </div>
            </div>

            {/* Custom Ideas list with clean grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ideas.map((item) => (
                <div key={item.id} className="p-5 bg-amber-50/20 border border-amber-100 rounded-3xl flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-200">
                        {item.category}
                      </span>

                      <button
                        onClick={() => deleteItem("ideas", item.id)}
                        className="p-1 text-slate-400 hover:text-red-500 transition rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="text-sm font-bold text-slate-850 mb-1.5">{item.title}</h3>
                    <p className="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">{item.content}</p>
                  </div>

                  <span className="text-[9px] text-slate-400 block mt-4 text-left">
                    {new Date(item.addedAt).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US')}
                  </span>
                </div>
              ))}

              {ideas.length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <p className="text-slate-400 text-xs italic">{t.emptyState}</p>
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* Elegant, humble credit footer without tech larpy online/ping dots */}
      <footer className="mt-16 text-center border-t border-slate-200 pt-6 px-4">
        <p className="text-xs text-slate-400 font-medium font-sans">
          {lang === "ar" 
            ? "جميع الحقوق محفوظة © ياسمين ٢٠٢٦ | منظم التجميل والقرآن والذكاء الاصطناعي الأنيق" 
            : "All rights reserved © Bloom 2026 | Self-Care, Beauty & Devout Organizer"}
        </p>
      </footer>
    </div>
  );
}
