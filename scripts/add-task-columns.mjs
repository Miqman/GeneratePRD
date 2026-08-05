/**
 * One-off migration: add blocked_by and acceptance_criteria columns to prd_tasks.
 * Run: node scripts/add-task-columns.mjs
 */
import { config } from "dotenv";
import postgres from "postgres";

config({ path: ".env.local" });

const sql = postgres(process.env.DATABASE_URL, { max: 1 });

await sql`
  ALTER TABLE prd_tasks
  ADD COLUMN IF NOT EXISTS blocked_by jsonb,
  ADD COLUMN IF NOT EXISTS acceptance_criteria jsonb
`;

console.log("✅ Columns added (or already existed).");
await sql.end();
