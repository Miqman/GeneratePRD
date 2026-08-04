import { getAIProvider } from "../lib/ai/provider";
import * as dotenv from "dotenv";
import { expand } from "dotenv-expand";

expand(dotenv.config({ path: ".env.local" }));

async function testPrompt(prompt) {
  try {
    const aiProvider = await getAIProvider();
    console.log(`\n--- Testing Prompt: "${prompt}" ---`);
    const result = await aiProvider.clarify(prompt, "id");
    console.log("Raw output:");
    console.log(result);
    // Try parsing
    const startIdx = result.indexOf("{");
    const endIdx = result.lastIndexOf("}");
    const cleaned = (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx)
      ? result.slice(startIdx, endIdx + 1)
      : result.trim();
    const parsed = JSON.parse(cleaned);
    console.log("Parsed successfully!");
    console.log(JSON.stringify(parsed, null, 2));
  } catch (err) {
    console.error("Test failed for prompt:", prompt, err);
  }
}

async function run() {
  await testPrompt("Aplikasi resep makanan sehat");
  await testPrompt("Sistem manajemen karyawan untuk kantor cabang");
}

run();
