import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BrandKit, ManualInputData } from "../types";
import { 
  SYSTEM_INSTRUCTION_URL, 
  generateUrlModePrompt, 
  SYSTEM_INSTRUCTION_MANUAL, 
  generateManualModePrompt, 
  generateAssetSystemInstruction, 
  generateAssetPrompt 
} from "./prompts";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

// Define the comprehensive schema for the Brand Profiler
const brandKitSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    url: { type: Type.STRING },
    summary: { type: Type.STRING },
    // Visual Identity
    colors: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hex: { type: Type.STRING },
          name: { type: Type.STRING },
          usage: { type: Type.STRING },
        },
        required: ["hex", "name", "usage"]
      }
    },
    fonts: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING, enum: ['Serif', 'Sans Serif', 'Display', 'Monospace', 'Script'] },
          usage: { type: Type.STRING },
        },
        required: ["name", "type", "usage"]
      }
    },
    voice: {
      type: Type.OBJECT,
      properties: {
        tone: { type: Type.ARRAY, items: { type: Type.STRING } },
        keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
        missionStatement: { type: Type.STRING },
        audience: { type: Type.STRING },
      },
      required: ["tone", "keywords", "missionStatement", "audience"]
    },
    // Strategic Profile
    profile: {
      type: Type.OBJECT,
      properties: {
        businessOverview: {
          type: Type.OBJECT,
          properties: {
            coreIdentity: { type: Type.STRING },
            revenueEstimate: { type: Type.STRING }, // New Financial Field
            positioning: {
              type: Type.OBJECT,
              properties: {
                primary: { type: Type.STRING },
                secondary: { type: Type.STRING },
                tertiary: { type: Type.STRING },
              },
              required: ["primary", "secondary", "tertiary"]
            },
            competitors: {
              type: Type.OBJECT,
              properties: {
                local: { type: Type.ARRAY, items: { type: Type.STRING } },
                national: { type: Type.ARRAY, items: { type: Type.STRING } },
                global: { type: Type.ARRAY, items: { type: Type.STRING } },
                deepDive: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      swot: {
                        type: Type.OBJECT,
                        properties: {
                          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                          opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
                          threats: { type: Type.ARRAY, items: { type: Type.STRING } },
                        },
                        required: ["strengths", "weaknesses", "opportunities", "threats"]
                      }
                    },
                    required: ["name", "swot"]
                  }
                }
              },
              required: ["local", "national", "global", "deepDive"]
            },
            competitiveAdvantages: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["coreIdentity", "revenueEstimate", "positioning", "competitors", "competitiveAdvantages"]
        },
        customerDemographics: {
          type: Type.OBJECT,
          properties: {
            segments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  percentage: { type: Type.STRING },
                  description: { type: Type.STRING },
                  painPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["name", "percentage", "description", "painPoints"]
              }
            }
          },
          required: ["segments"]
        },
        products: {
          type: Type.OBJECT,
          properties: {
            topRevenue: { type: Type.ARRAY, items: { type: Type.STRING } },
            emergingGrowth: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["topRevenue", "emergingGrowth"]
        },
        valueProposition: {
          type: Type.OBJECT,
          properties: {
            primaryValueDrivers: { type: Type.ARRAY, items: { type: Type.STRING } },
            emotionalBenefits: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["primaryValueDrivers", "emotionalBenefits"]
        },
        story: {
          type: Type.OBJECT,
          properties: {
            visionaryLeap: { type: Type.STRING },
            missionStatement: { type: Type.STRING },
            archetype: { type: Type.STRING },
            personalityTraits: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["visionaryLeap", "missionStatement", "archetype", "personalityTraits"]
        }
      },
      required: ["businessOverview", "customerDemographics", "products", "valueProposition", "story"]
    }
  },
  required: ["name", "url", "colors", "fonts", "voice", "summary", "profile"]
};

export const extractBrandData = async (url: string, onLog: (msg: string) => void): Promise<BrandKit> => {
  const ai = getAIClient();
  const model = "gemini-3-pro-preview"; 

  onLog(`[System] Initializing Neural Brand Architect (${model})...`);
  onLog(`[System] Allocating compute for deep-dive analysis...`);
  onLog(`[Agent] Initiating Multi-Vector Strategic Protocol on: ${url}`);

  try {
    const response = await ai.models.generateContent({
      model,
      contents: generateUrlModePrompt(url),
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: brandKitSchema,
        thinkingConfig: { thinkingBudget: 4096 }, 
        systemInstruction: SYSTEM_INSTRUCTION_URL
      }
    });

    onLog("[Agent] Strategic reasoning complete. Synthesizing vector profile...");
    
    const text = response.text;
    if (!text) {
      throw new Error("Received empty response from the model.");
    }

    onLog("[System] Validating JSON schema integrity...");
    
    const cleanJson = text.replace(/```json\n|\n```/g, "").trim();
    return JSON.parse(cleanJson) as BrandKit;

  } catch (error) {
    console.error("Extraction failed:", error);
    onLog(`[Error] Protocol failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    throw error;
  }
};

export const extractBrandDataFromInputs = async (data: ManualInputData, onLog: (msg: string) => void): Promise<BrandKit> => {
  const ai = getAIClient();
  const model = "gemini-3-pro-preview"; 

  onLog(`[System] Initializing Multimodal Brand Ingestion (${model})...`);
  onLog(`[System] Analyzing ${data.visuals.length} visual assets and ${data.documents.length} strategic documents...`);

  try {
    const parts: any[] = [
      {
        text: generateManualModePrompt(data)
      }
    ];

    // Add Visuals (Images)
    data.visuals.forEach(img => {
      parts.push({
        inlineData: {
          mimeType: img.mimeType,
          data: img.data
        }
      });
    });

    // Add Documents (PDFs/Text)
    data.documents.forEach(doc => {
      parts.push({
        inlineData: {
          mimeType: doc.mimeType,
          data: doc.data
        }
      });
    });

    const response = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: brandKitSchema,
        thinkingConfig: { thinkingBudget: 4096 },
        systemInstruction: SYSTEM_INSTRUCTION_MANUAL
      }
    });

    onLog("[Agent] Multimodal analysis complete. Synthesizing brand profile...");
    
    const text = response.text;
    if (!text) {
      throw new Error("Received empty response from the model.");
    }
    
    const cleanJson = text.replace(/```json\n|\n```/g, "").trim();
    return JSON.parse(cleanJson) as BrandKit;

  } catch (error) {
    console.error("Manual extraction failed:", error);
    onLog(`[Error] Protocol failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    throw error;
  }
};

export const generateAsset = async (
  brandKit: BrandKit, 
  instruction: string, 
  assetType: string
): Promise<string> => {
  const ai = getAIClient();
  const model = "gemini-3-pro-preview"; 

  const prompt = generateAssetPrompt(brandKit, instruction, assetType);

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: generateAssetSystemInstruction(brandKit.name)
    }
  });

  return response.text || "Failed to generate asset. Please try again.";
};