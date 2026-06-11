ALTER TABLE "links" ADD COLUMN "short_url" text NOT NULL;--> statement-breakpoint
ALTER TABLE "links" DROP COLUMN "slug";