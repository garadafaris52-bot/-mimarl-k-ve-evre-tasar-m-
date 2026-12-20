import { GoogleGenAI } from "@google/genai";
import type { Locale, TermLayer } from "./i18n";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateStudioResponse({
  prompt,
  locale,
  termLayer,
  glossaryHints,
}: {
  prompt: string;
  locale: Locale;
  termLayer: TermLayer;
  glossaryHints?: string[];
}) {
  const systemInstruction = [
    "You are an expert Interior Architecture (İç Mimarlık) academic and studio assistant.",
    `Respond strictly in locale: ${params.locale}.`,
    `Terminology layer: ${params.termLayer} (standard = everyday studio phrasing, technical = formal academic terms).`,
    params.glossaryHints?.length ?
      `Use these approved glossary terms: ${params.glossaryHints.join(", "}.` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const res = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    contents: params.prompt,
    config: { systemInstruction },
  });

  return res.text ?? "";
