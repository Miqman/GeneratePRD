import { jsonrepair } from "jsonrepair";

/**
 * Robustly parses JSON from LLM responses, repairing common syntax flaws
 * such as unescaped newlines, missing quotes, trailing commas, and truncation.
 */
export function safeParseJSON<T = any>(rawText: string): T | null {
  if (!rawText || typeof rawText !== "string") return null;

  // 1. Extract JSON array or object string
  let extracted = rawText.trim();
  const arrayMatch = extracted.match(/\[[\s\S]*\]/);
  const objectMatch = extracted.match(/\{[\s\S]*\}/);

  if (arrayMatch) {
    extracted = arrayMatch[0];
  } else if (objectMatch) {
    extracted = objectMatch[0];
  }

  // 2. Try native JSON.parse first
  try {
    return JSON.parse(extracted) as T;
  } catch (firstErr) {
    // Continue to repair attempts
  }

  // 3. Clean common LLM formatting issues (unescaped linebreaks inside strings, control chars)
  let sanitized = extracted
    .replace(/[\u0000-\u001F]+/g, " ") // replace control characters with space
    .replace(/,\s*([\]}])/g, "$1");   // remove trailing commas before ] or }

  try {
    return JSON.parse(sanitized) as T;
  } catch (secondErr) {
    // Continue to jsonrepair
  }

  // 4. Use jsonrepair package to fix truncated/malformed JSON strings
  try {
    const repaired = jsonrepair(extracted);
    return JSON.parse(repaired) as T;
  } catch (repairErr) {
    console.error("[safeParseJSON] All JSON parsing & repair attempts failed:", repairErr);
    return null;
  }
}
