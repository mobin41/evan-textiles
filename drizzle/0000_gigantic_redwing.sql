CREATE TYPE "public"."two_factor_method" AS ENUM('EMAIL', 'SMS');--> statement-breakpoint
CREATE TABLE "admin_users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"username" text NOT NULL,
	"passwordHash" text NOT NULL,
	"email" text,
	"phone" text,
	"isTwoFactorEnabled" boolean DEFAULT false NOT NULL,
	"twoFactorMethod" "two_factor_method" DEFAULT 'EMAIL' NOT NULL,
	"backupCodes" jsonb DEFAULT '[]'::jsonb NOT NULL,
	CONSTRAINT "admin_users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "dresses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"category" text NOT NULL,
	"fabricType" text NOT NULL,
	"price" numeric(10, 2) NOT NULL,
	"discountPrice" numeric(10, 2),
	"sizes" text[] DEFAULT '{}' NOT NULL,
	"colors" text[] DEFAULT '{}' NOT NULL,
	"stockCount" integer DEFAULT 0 NOT NULL,
	"images" text[] DEFAULT '{}' NOT NULL,
	"isFeatured" boolean DEFAULT false NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "otp_verifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"adminId" uuid NOT NULL,
	"otpCode" text NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "store_settings" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "store_settings_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"storeName" text DEFAULT 'Evan Textiles' NOT NULL,
	"logoUrl" text,
	"tagline" text,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "otp_verifications" ADD CONSTRAINT "otp_verifications_adminId_admin_users_id_fk" FOREIGN KEY ("adminId") REFERENCES "public"."admin_users"("id") ON DELETE cascade ON UPDATE no action;