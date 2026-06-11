ALTER TABLE "links" ADD COLUMN "slug" text NOT NULL;--> statement-breakpoint
ALTER TABLE "links" DROP COLUMN "short_url";