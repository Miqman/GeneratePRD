ALTER TABLE "prd_features" ADD COLUMN "user_stories" jsonb;--> statement-breakpoint
ALTER TABLE "prd_sessions" ADD COLUMN "roadmap_status" text DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE "prd_sessions" ADD COLUMN "is_public" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "prd_tasks" ADD COLUMN "blocked_by" jsonb;--> statement-breakpoint
ALTER TABLE "prd_tasks" ADD COLUMN "acceptance_criteria" jsonb;