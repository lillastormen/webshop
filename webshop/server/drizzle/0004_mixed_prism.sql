CREATE TABLE "order_statuses" (
	"code" varchar(32) PRIMARY KEY NOT NULL
);
--> statement-breakpoint
INSERT INTO "order_statuses" ("code")
VALUES ('confirmed'), ('shipped'), ('delivered'), ('cancelled');
--> statement-breakpoint
ALTER TABLE "order_statuses" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "status" varchar(32) DEFAULT 'confirmed' NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_status_order_statuses_code_fk" FOREIGN KEY ("status") REFERENCES "public"."order_statuses"("code") ON DELETE restrict ON UPDATE no action;