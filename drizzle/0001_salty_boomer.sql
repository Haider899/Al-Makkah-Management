CREATE TABLE `expenses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`vehicleId` int,
	`category` enum('repair','maintenance','transport','customs','insurance','registration','cleaning','parts','labor','utilities','rent','staff','marketing','other') NOT NULL,
	`description` varchar(255) NOT NULL,
	`amount` decimal(12,2) NOT NULL,
	`expenseDate` datetime NOT NULL,
	`paymentMethod` enum('cash','bank_transfer','check','credit_card','other') NOT NULL,
	`notes` longtext,
	`recordedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `expenses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `installmentPayments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`planId` int NOT NULL,
	`installmentNumber` int NOT NULL,
	`dueDate` datetime NOT NULL,
	`amount` decimal(12,2) NOT NULL,
	`paidAmount` decimal(12,2) DEFAULT '0',
	`paymentDate` datetime,
	`paymentMethod` enum('cash','bank_transfer','check','credit_card','other'),
	`status` enum('pending','paid','overdue','partial') NOT NULL DEFAULT 'pending',
	`notes` longtext,
	`recordedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `installmentPayments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `installmentPlans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`saleId` int NOT NULL,
	`vehicleId` int NOT NULL,
	`totalAmount` decimal(12,2) NOT NULL,
	`numberOfInstallments` int NOT NULL,
	`installmentAmount` decimal(12,2) NOT NULL,
	`startDate` datetime NOT NULL,
	`frequency` enum('weekly','biweekly','monthly','quarterly') NOT NULL DEFAULT 'monthly',
	`status` enum('active','completed','defaulted') NOT NULL DEFAULT 'active',
	`notes` longtext,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `installmentPlans_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notificationLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` enum('installment_due','installment_overdue','new_sale','large_expense','vehicle_sold','payment_received') NOT NULL,
	`relatedEntityType` enum('sale','installment_plan','installment_payment','expense'),
	`relatedEntityId` varchar(100),
	`title` varchar(255) NOT NULL,
	`content` longtext,
	`sentToOwner` boolean DEFAULT false,
	`sentAt` timestamp DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notificationLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `purchases` (
	`id` int AUTO_INCREMENT NOT NULL,
	`vehicleId` int NOT NULL,
	`sellerName` varchar(255) NOT NULL,
	`sellerPhone` varchar(20),
	`sellerEmail` varchar(320),
	`sellerAddress` text,
	`purchaseDate` datetime NOT NULL,
	`purchasePrice` decimal(12,2) NOT NULL,
	`paymentMethod` enum('cash','bank_transfer','check','other') NOT NULL,
	`notes` longtext,
	`recordedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `purchases_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `sales` (
	`id` int AUTO_INCREMENT NOT NULL,
	`vehicleId` int NOT NULL,
	`buyerName` varchar(255) NOT NULL,
	`buyerPhone` varchar(20),
	`buyerEmail` varchar(320),
	`buyerAddress` text,
	`saleDate` datetime NOT NULL,
	`salePrice` decimal(12,2) NOT NULL,
	`paymentMethod` enum('cash','bank_transfer','check','installment','mixed') NOT NULL,
	`notes` longtext,
	`recordedBy` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sales_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vehicleDocuments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`vehicleId` int NOT NULL,
	`documentType` enum('registration','insurance','purchase_invoice','inspection','maintenance','other') NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`fileUrl` text NOT NULL,
	`fileKey` varchar(500) NOT NULL,
	`mimeType` varchar(100),
	`fileSize` int,
	`uploadedBy` int,
	`uploadedAt` timestamp DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vehicleDocuments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vehicles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`chassisNumber` varchar(100) NOT NULL,
	`make` varchar(100) NOT NULL,
	`model` varchar(100) NOT NULL,
	`year` int NOT NULL,
	`color` varchar(50),
	`bodyType` varchar(50),
	`mileage` int,
	`engineNumber` varchar(100),
	`registrationNumber` varchar(100),
	`purchasePrice` decimal(12,2) NOT NULL,
	`salePrice` decimal(12,2),
	`status` enum('available','sold','reserved','maintenance') NOT NULL DEFAULT 'available',
	`purchaseDate` datetime,
	`saleDate` datetime,
	`notes` longtext,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `vehicles_id` PRIMARY KEY(`id`),
	CONSTRAINT `vehicles_chassisNumber_unique` UNIQUE(`chassisNumber`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('owner','admin','staff') NOT NULL DEFAULT 'staff';