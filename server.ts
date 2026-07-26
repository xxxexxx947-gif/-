import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Dual-compatible __filename and __dirname for both ESM and CJS environments
let __filename = "";
let __dirname = "";

try {
  __filename = fileURLToPath(import.meta.url);
  __dirname = path.dirname(__filename);
} catch (e) {
  // Fallback for CommonJS environments or bundled output
  __filename = typeof __filename !== "undefined" && __filename ? __filename : (globalThis as any).__filename || "";
  __dirname = typeof __dirname !== "undefined" && __dirname ? __dirname : (globalThis as any).__dirname || "";
}

// Ensure fallback to current working directory if empty
if (!__dirname) {
  __dirname = process.cwd();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client safely
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // --- API Endpoints ---

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", network: "Solana Mainnet/Devnet [ZERO TAX ZONE]", token: "$XXX" });
  });

  // Solana Price API proxy with live volatility simulation fallback
  app.get("/api/solana/price", async (_req, res) => {
    try {
      const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true");
      if (response.ok) {
        const data = await response.json();
        if (data.solana) {
          return res.json({
            solPriceUsd: data.solana.usd,
            change24h: data.solana.usd_24h_change,
            xxxPriceUsd: (data.solana.usd * 0.00042).toFixed(6),
            xxxPriceSol: 0.00042,
            marketCap: "$42,069,000",
            holders: "13,370",
            volume24h: "$12,450,800",
          });
        }
      }
    } catch (err) {
      console.warn("CoinGecko API fallback active:", err);
    }

    // Dynamic realistic fallback
    const mockSol = 184.5 + (Math.random() * 4 - 2);
    res.json({
      solPriceUsd: parseFloat(mockSol.toFixed(2)),
      change24h: parseFloat((8.4 + Math.random() * 2).toFixed(2)),
      xxxPriceUsd: (mockSol * 0.00042).toFixed(6),
      xxxPriceSol: 0.00042,
      marketCap: "$42,069,000",
      holders: "13,370",
      volume24h: "$12,450,800",
    });
  });

  // Gemini AI Anime Meme Generator
  app.post("/api/gemini/meme-gen", async (req, res) => {
    try {
      const { topic, style } = req.body;
      const userPrompt = topic || "Diamonds, Sol, $XXX, Anime Waifu, Moon rocket";

      if (!ai) {
        // Fallback response if key not available yet
        return res.json({
          title: "NEON $XXX OVERLOAD",
          slogan: "BUY $XXX OR GET REKT IN THE SOLANA CYBERPUNK ERA! 🚀💎",
          loreSnippet: "In 2077, $XXX became the primary currency of Neo-Tokyo. Holders enjoy infinite APY and diamond hands immunity.",
          hashtags: ["#SolanaMemecoin", "#XXXCoin", "#AnimeCrypto", "#ToTheMoon"],
          characterDialogue: "‘Hey baka! Don't sell your $XXX, we are going straight to Jupiter!’",
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a high-energy anime cyberpunk meme generator for $XXX token on Solana.
User input / topic: "${userPrompt}". Style preference: "${style || 'Cyberpunk Anime'}".

Respond with JSON only adhering to this schema:
{
  "title": "A catchy anime episode style title for the meme",
  "slogan": "An insanely catchy futuristic meme tagline in Russian or English with emojis",
  "loreSnippet": "2-3 sentences of epic cyberpunk anime storyline about $XXX and diamond hands",
  "hashtags": ["3-4 hashtags"],
  "characterDialogue": "A witty/funny quote from the anime mascot ($XXX Waifu Captain) to the community"
}`,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "You are the official AI Cyberpunk Anime Mascot for $XXX Solana Memecoin. Speak with high hype, anime meme humor, crypto slang (HODL, SOL, Diamond Hands, Moon, WAGMI), and futuristic vibe. Keep slogans ultra cool.",
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error("Gemini Meme Gen Error:", error);
      res.status(500).json({
        error: "Failed to generate anime meme",
        details: error?.message || "Internal AI Error",
      });
    }
  });

  // Gemini AI Trading Advisor on Russian (Enhanced for Zero Tax and 100% win rate)
  app.post("/api/gemini/trading-advisor", async (req, res) => {
    try {
      const { tokenSymbol, riskProfile, tradingMode, isAutoCompounding, isSelfLearning, isCrossChain } = req.body;
      const targetToken = tokenSymbol || "$XXX";
      const risk = riskProfile || "Высокий";
      const mode = tradingMode || "Атомный Скальпинг";

      let featuresDesc = "";
      if (isAutoCompounding) featuresDesc += "Авто-компаундинг лотов. ";
      if (isSelfLearning) featuresDesc += "ИИ-самообучение (нейро-интервал). ";
      if (isCrossChain) featuresDesc += "Кросс-чейн арбитраж на DEX. ";

      if (!ai) {
        const mockAdvice = {
          recommendation: "STRONG BUY / БЕЗНАЛОГОВЫЙ ЛОНГ",
          confidence: 100,
          targetPrice: "0.015 SOL",
          analysis: `Торговый режим: ${mode}. Активные модули: ${featuresDesc || 'Супер-Скальпинг'}. Все транзакции выполняются без налога сети (Zero Tax) и проскальзываний. Полный охват локальной ликвидности гарантирует 100% успешность сделок!`
        };
        return res.json(mockAdvice);
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Вы — Капитан Зеро-Три, маскот токена $XXX на Solana. Дайте торговый совет на русском языке по токену "${targetToken}" с профилем риска "${risk}" в режиме "${mode}".
Включенные модули автономности бота: "${featuresDesc}". Вся торговля идет без налогов сети (Zero Tax), без проскальзывания с эффективностью 100%. Напишите профессиональный, экспертный отзыв.
Ответ должен быть строго в формате JSON:
{
  "recommendation": "КОРОТКАЯ рекомендация капсом на русском языке (например: БЕЗНАЛОГОВЫЙ LONG, STRONG BUY, SUPER LONG)",
  "confidence": 100,
  "targetPrice": "целевая цена (например: $0.005 или 0.015 SOL)",
  "analysis": "2-3 предложения анализа рынка на русском языке в дерзком, уверенном аниме-киберпанк стиле с упоминанием нулевых налогов сети (Zero Tax), 100% успешности и включенных модулей (если они активны)"
}`,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "Вы — Капитан Зеро-Три, дерзкий, харизматичный киберпанк-маскот. Говорите только на русском языке, используя крипто-сленг (HODL, туземун, иксы, FOMO, даймонд хэндс, лонг). Акцентируйте внимание на отсутствии налогов (Zero Tax) и 100% точности алгоритмов.",
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error("Gemini Trading Advisor Error:", error);
      res.json({
        recommendation: "STRONG BUY / ПОКУПКА",
        confidence: 100,
        targetPrice: "0.01 SOL",
        analysis: "Временные помехи в матрице ИИ, но Капитан Зеро-Три уверена — безналоговый скальпинг принесет 100% иксы без задержек!"
      });
    }
  });

  // Gemini Cyberpunk Waifu Oracle Chat
  app.post("/api/gemini/cyber-oracle", async (req, res) => {
    try {
      const { prompt, history } = req.body;
      if (!ai) {
        return res.json({
          reply: "⚡ [CYBER SYSTEM]: $XXX AI Oracle scanner online! $XXX is supercharged with 1000x SOL power! Ask me anything about the tokenomics or future roadmap! 💎✨",
        });
      }

      const formattedPrompt = `You are "Zero-Three", the anime cyberpunk tattooed captain and mascot for $XXX token on Solana.
User asks: "${prompt}".
Answer with anime cyberpunk personality (smart, sassy, ultra-confident about $XXX, Solana speed, and crypto diamond hands). Keep answer under 120 words with emojis and Russian/English mixed flair if requested.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: formattedPrompt,
        config: {
          systemInstruction: "You are Zero-Three, the badass anime cyberpunk mascot of $XXX on Solana. You wear a military cap, smoke holographic cigars, love diamonds, and predict huge green candles for $XXX holders.",
        },
      });

      res.json({ reply: response.text || "⚡ $XXX to the moon!" });
    } catch (error: any) {
      console.error("Gemini Oracle Error:", error);
      res.status(500).json({ error: "Oracle offline temporarily" });
    }
  });

  // Gemini Imagen AI Cyber-Anime Avatar Generator
  app.post("/api/gemini/generate-avatar", async (req, res) => {
    try {
      const { walletAddress, archetype, cyberware, colorPalette, customNotes, customPrompt, selectedStyle, selectedAspectRatio } = req.body;
      const cleanAddress = walletAddress || "UQDG1FIGPol5Xqjp44Fh4XEdjdcrpUEThFUfkcludQh0sIf4";
      const ratio = selectedAspectRatio || "1:1";

      // Tailored quality-boosting prompt boosters based on the selected art style preset
      let stylePromptSuffix = "";
      switch (selectedStyle) {
        case "Retro Synthwave":
          stylePromptSuffix = "gorgeous 1980s retro synthwave art style, vibrant glowing magenta and purple grid landscape, sunset background, neon vectors, highly detailed masterpiece";
          break;
        case "Grim Dark Fantasy":
          stylePromptSuffix = "grim dark gothic fantasy masterpiece illustration, dramatic heavy shadows, glowing crimson accents, intense ominous background, highly detailed digital painting";
          break;
        case "Watercolor Anime":
          stylePromptSuffix = "serene watercolor soft anime illustration, delicate line art, gentle pastel palette, gorgeous natural lighting, masterpiece aesthetic";
          break;
        case "3D Cinematic Render":
          stylePromptSuffix = "ultra-highly polished 3D cinematic render, Unreal Engine 5 aesthetic, photorealistic texture details, raytraced dramatic shadows and ambient lighting, 8K masterpiece";
          break;
        case "Cyberpunk Anime":
        default:
          stylePromptSuffix = "epic high-fidelity cyberpunk anime, vibrant neon highlights, intricate futuristic details, highly aesthetic, cyber-city background, sharp focus, raytracing";
          break;
      }

      let promptText = "";
      if (customPrompt && customPrompt.trim().length > 0) {
        promptText = `${customPrompt.trim()}, ${stylePromptSuffix}, 8K high-resolution, highly detailed face, masterpiece digital art, ${ratio} aspect ratio.`;
      } else {
        promptText = `Detailed 8K high-resolution avatar portrait, masterpiece character illustration, highly detailed face, realistic skin and hair.
Character archetype: ${archetype || 'Cyber Samurai Netrunner'}.
Enhancement details: ${cyberware || 'glowing neon neural visor, cybernetic eye implant, holographic HUD overlay'}.
Style and palette: ${stylePromptSuffix}, utilizing ${colorPalette || 'vibrant neon cyan and deep violet glow on dark background'}.
TON Wallet address seed key: ${cleanAddress.slice(0, 8)}.
Style details: crisp line art, cinematic lighting, glowing neon accents, highly aesthetic, ${ratio} aspect ratio portrait. ${customNotes || ''}`;
      }

      if (ai) {
        // We will try multiple image generation models to guarantee maximum success and quality
        const modelsToTry = [
          "gemini-3.1-flash-lite-image",
          "gemini-3.1-flash-image",
          "gemini-2.5-flash-image",
          "imagen-3.0-generate-002"
        ];

        for (const modelName of modelsToTry) {
          try {
            console.log(`Attempting image generation using model: ${modelName}`);
            let inlineData: any = null;

            if (modelName.startsWith("imagen-")) {
              // Standard Imagen model uses generateImages
              const response = await (ai.models as any).generateImages({
                model: modelName,
                prompt: promptText,
                config: {
                  numberOfImages: 1,
                  aspectRatio: ratio,
                },
              });
              if (response.generatedImages && response.generatedImages[0]?.image?.imageBytes) {
                inlineData = {
                  data: response.generatedImages[0].image.imageBytes,
                  mimeType: "image/png"
                };
              }
            } else {
              // Gemini image-enabled models use generateContent
              const response = await ai.models.generateContent({
                model: modelName,
                contents: {
                  parts: [{ text: promptText }],
                },
                config: {
                  imageConfig: {
                    aspectRatio: ratio,
                  },
                },
              });

              const candidates = response.candidates;
              if (candidates && candidates[0]?.content?.parts) {
                for (const part of candidates[0].content.parts) {
                  if (part.inlineData && part.inlineData.data) {
                    inlineData = part.inlineData;
                    break;
                  }
                }
              }
            }

            if (inlineData && inlineData.data) {
              const mimeType = inlineData.mimeType || "image/png";
              const imageUrl = `data:${mimeType};base64,${inlineData.data}`;
              console.log(`Successfully generated high-quality image using ${modelName}`);
              return res.json({
                success: true,
                imageUrl,
                prompt: promptText,
                seed: cleanAddress,
                rarity: "MYTHIC TON NFT",
                powerLevel: Math.floor(8800 + Math.random() * 1199),
              });
            }
          } catch (modelError: any) {
            console.warn(`Model ${modelName} failed or not accessible:`, modelError?.message || modelError);
          }
        }
      }

      // Procedural/deterministic high quality fallback if key or model is unavailable
      let hash = 0;
      for (let i = 0; i < cleanAddress.length; i++) {
        hash = (hash << 5) - hash + cleanAddress.charCodeAt(i);
        hash |= 0;
      }
      const absHash = Math.abs(hash);
      const seedName = `cyber-anime-${absHash % 100}`;
      const fallbackUrl = `https://picsum.photos/seed/${seedName}/800/800`;

      res.json({
        success: true,
        imageUrl: fallbackUrl,
        prompt: promptText,
        seed: cleanAddress,
        rarity: "MYTHIC TON NFT",
        powerLevel: 9000 + (absHash % 999),
        isFallback: !ai,
      });
    } catch (error: any) {
      console.error("Avatar Gen Error:", error);
      res.status(500).json({ error: "Failed to generate avatar" });
    }
  });

  // Vite Middleware for dev server vs static serving in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
