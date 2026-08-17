CREATE TABLE `confirmed_plans` (
	`id` text PRIMARY KEY NOT NULL,
	`date_plan_id` text NOT NULL,
	`option_id` text NOT NULL,
	`meeting_time` text DEFAULT '' NOT NULL,
	`meeting_place` text DEFAULT '' NOT NULL,
	`itinerary` text DEFAULT '' NOT NULL,
	`estimated_budget` real DEFAULT 0 NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`confirmed_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`date_plan_id`) REFERENCES `date_plans`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`option_id`) REFERENCES `options`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `confirmed_plans_plan_unique` ON `confirmed_plans` (`date_plan_id`);--> statement-breakpoint
CREATE TABLE `date_plans` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`city` text NOT NULL,
	`date` text NOT NULL,
	`date_type` text NOT NULL,
	`budget_min` integer DEFAULT 0 NOT NULL,
	`budget_max` integer DEFAULT 0 NOT NULL,
	`notes` text DEFAULT '' NOT NULL,
	`invite_code` text NOT NULL,
	`status` text DEFAULT 'planning' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `date_plans_invite_code_unique` ON `date_plans` (`invite_code`);--> statement-breakpoint
CREATE TABLE `options` (
	`id` text PRIMARY KEY NOT NULL,
	`date_plan_id` text NOT NULL,
	`title` text NOT NULL,
	`venue_name` text DEFAULT '' NOT NULL,
	`address` text DEFAULT '' NOT NULL,
	`activity_type` text NOT NULL,
	`start_time` text DEFAULT '' NOT NULL,
	`duration_minutes` integer DEFAULT 120 NOT NULL,
	`price_per_person` integer DEFAULT 0 NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`map_url` text DEFAULT '' NOT NULL,
	`created_by` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`date_plan_id`) REFERENCES `date_plans`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`created_by`) REFERENCES `participants`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `participants` (
	`id` text PRIMARY KEY NOT NULL,
	`date_plan_id` text NOT NULL,
	`guest_name` text NOT NULL,
	`guest_token_hash` text NOT NULL,
	`role` text DEFAULT 'guest' NOT NULL,
	`joined_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`date_plan_id`) REFERENCES `date_plans`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `participants_plan_name_unique` ON `participants` (`date_plan_id`,`guest_name`);--> statement-breakpoint
CREATE TABLE `tasks` (
	`id` text PRIMARY KEY NOT NULL,
	`date_plan_id` text NOT NULL,
	`title` text NOT NULL,
	`assignee_type` text DEFAULT 'both' NOT NULL,
	`completed` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`date_plan_id`) REFERENCES `date_plans`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `votes` (
	`id` text PRIMARY KEY NOT NULL,
	`option_id` text NOT NULL,
	`participant_id` text NOT NULL,
	`value` text NOT NULL,
	`comment` text DEFAULT '' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`option_id`) REFERENCES `options`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`participant_id`) REFERENCES `participants`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `votes_option_participant_unique` ON `votes` (`option_id`,`participant_id`);