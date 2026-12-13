UPDATE "users" SET "preferred_theme" = 'warm-kitchen' WHERE "preferred_theme" IN ('fresh-matcha', 'system');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "preferred_theme" DROP DEFAULT;--> statement-breakpoint
ALTER TYPE "public"."app_theme" RENAME TO "app_theme_old";--> statement-breakpoint
CREATE TYPE "public"."app_theme" AS ENUM('warm-kitchen', 'dark-espresso');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "preferred_theme" TYPE "public"."app_theme" USING "preferred_theme"::text::"public"."app_theme";--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "preferred_theme" SET DEFAULT 'warm-kitchen';--> statement-breakpoint
DROP TYPE "public"."app_theme_old";--> statement-breakpoint
ALTER TABLE "recipes" DROP COLUMN IF EXISTS "locale";
