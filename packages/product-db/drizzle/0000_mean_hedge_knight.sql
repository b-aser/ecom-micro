CREATE TABLE "catagory" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "catagory_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar,
	"slug" varchar,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "catagory_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "products_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar,
	"short_description" varchar,
	"description" varchar,
	"price" integer,
	"sizes" varchar[],
	"colors" varchar[],
	"images" json,
	"catagory_slug" varchar,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_catagory_slug_catagory_slug_fk" FOREIGN KEY ("catagory_slug") REFERENCES "public"."catagory"("slug") ON DELETE cascade ON UPDATE no action;