import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client on server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiEnabled: !!ai });
});

// Classification Endpoint using Gemini
app.post("/api/classify", async (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string") {
    res.status(400).json({ error: "Text content is required" });
    return;
  }

  // Fallback heuristic classifier when Gemini is keyless or fails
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
      // Simple heuristic for links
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
          title: line.replace(/https?:\/\/\S+/i, "").trim() || "فيديو عناية / Care video",
          url: line.match(/https?:\/\/\S+/i)?.[0] || line,
          category,
          platform: isYoutube ? "youtube" : isTiktok ? "tiktok" : "other"
        });
      }
      // Simple heuristic for Recipes
      else if (lower.includes("وصفة") || lower.includes("recipe") || lower.includes("خلطة")) {
        let category: 'hair' | 'face' | 'body' = "face";
        if (lower.includes("شعر") || lower.includes("hair")) {
          category = "hair";
        } else if (lower.includes("جسم") || lower.includes("body")) {
          category = "body";
        }
        recipes.push({
          title: line,
          ingredients: "المكونات حسب الوصفة / Ingredients as per recipe",
          steps: "الخطوات حسب الوصفة / Preparation instructions",
          category
        });
      }
      // Simple heuristic for Routines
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
      // Simple heuristic for shopping
      else if (lower.includes("شراء") || lower.includes("اشتري") || lower.includes("buy") || lower.includes("مشتريات") || lower.includes("سوبرماركت") || lower.includes("صيدلية")) {
        shopping.push({
          title: line.replace(/شراء|اشتري|buy|مشتريات/gi, "").trim() || line,
          category: lower.includes("مكياج") || lower.includes("بشرة") || lower.includes("تجميل") || lower.includes("makeup") ? "cosmetics" : "general"
        });
      }
      // Simple heuristic for ideas
      else if (lower.includes("فكرة") || lower.includes("idea") || lower.includes("أفكر") || lower.includes("خاطرة")) {
        ideas.push({
          title: "فكرة ملهمة / Inspired Idea",
          content: line,
          category: "General"
        });
      }
      // Default to tasks
      else {
        tasks.push({
          title: line,
          priority: lower.includes("مهم") || lower.includes("urgent") || lower.includes("ضروري") ? "high" : "medium"
        });
      }
    }

    return { links, recipes, routines, shopping, tasks, ideas };
  };

  if (!ai) {
    // If Gemini is not set up, respond immediately with heuristics
    const fallbackData = getHeuristicFallback(text);
    res.json({ source: "heuristics", status: "success", data: fallbackData });
    return;
  }

  try {
    const prompt = `You are an expert bilingual life organizer. Analyze the user's input and extract actionable items. Put them structured into the required schema. Support Arabic and English naturally depending on what's written.
User random text: "${text}"

Rules:
1. Parse all segments. A single paragraph can contain multiple different items (e.g. buying something, routine item, a link, a recipe).
2. For Youtube/TikTok links, if the text contains a URL (e.g. youtube.com, youtu.be, tiktok.com), yield a 'links' item. Determine 'category' (one of: skin, body, food) and 'platform' (youtube, tiktok, or other). Provide a beautiful 'title' based on context or make it descriptive.
3. For recipes (hair/face/body masks, foods/juices, skin treatments), yield 'recipes'. Provide title, ingredients, steps, and correct category ('hair', 'face', 'body').
4. For routines, map things to 'morning', 'evening', or 'night'. Map the category to ('quran', 'azkar', 'prayer', 'custom'). Example "سورة الملك" is Quran, "أذكار الصباح" is Azkar, "صلاة الوتر" is prayer.
5. For things to buy, put in 'shopping'. E.g. "أريد شراء زيت جوز الهند" -> Title: "زيت جوز الهند", category: "cosmetics".
6. For tasks or generic to-dos, put in 'tasks'. Set priority ('high', 'medium', 'low').
7. For ideas, thoughts, inspirations, put in 'ideas'.
8. If nothing fits exactly, default to placing it in 'tasks' or 'ideas' or 'shopping' (if mentions of getting/acquiring).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            links: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Elegant title for this URL link" },
                  url: { type: Type.STRING, description: "Fully-qualified URL extracted from text" },
                  category: { type: Type.STRING, description: "Must be: skin, body, or food" },
                  platform: { type: Type.STRING, description: "Must be: youtube, tiktok, or other" }
                },
                required: ["title", "url", "category", "platform"]
              }
            },
            recipes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Name of the recipe" },
                  ingredients: { type: Type.STRING, description: "List of ingredients, preferably Arabic or matching content language" },
                  steps: { type: Type.STRING, description: "Step-by-step prep instructions" },
                  category: { type: Type.STRING, description: "Must be: hair, face, or body" }
                },
                required: ["title", "ingredients", "steps", "category"]
              }
            },
            routines: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, description: "Schedule: morning, evening, or night" },
                  category: { type: Type.STRING, description: "Must be: quran, azkar, prayer, or custom" },
                  text: { type: Type.STRING, description: "Brief description of the item" }
                },
                required: ["type", "category", "text"]
              }
            },
            shopping: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Name of the item to buy" },
                  category: { type: Type.STRING, description: "Subcategory of item like cosmetics, grocery, general" }
                },
                required: ["title", "category"]
              }
            },
            tasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Task title" },
                  priority: { type: Type.STRING, description: "Priority: high, medium, low" }
                },
                required: ["title", "priority"]
              }
            },
            ideas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Quick summary of the idea" },
                  content: { type: Type.STRING, description: "Main detailed thought" },
                  category: { type: Type.STRING, description: "General category tag" }
                },
                required: ["title", "content", "category"]
              }
            }
          }
        }
      }
    });

    const textOutput = response.text || "{}";
    const data = JSON.parse(textOutput);
    res.json({ source: "gemini", status: "success", data });
  } catch (error: any) {
    console.error("Gemini classification failed, reverting to heuristics:", error);
    // Silent failover to heuristic parsing
    const fallbackData = getHeuristicFallback(text);
    res.json({ source: "heuristics-failover", status: "success", data: fallbackData, error: error.message });
  }
});

// Configure Vite middleware or serve static files
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULLSTACK] Server listenting on http://0.0.0.0:${PORT}`);
  });
}

start();
