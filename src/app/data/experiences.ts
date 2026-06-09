// Experience data model + seed defaults.
// Stored in Redis (key: "experiences") and managed from /admin/experience.

export interface Experience {
	id: string;
	role: string; // e.g. "Full Stack Developer"
	company: string; // e.g. "IntelliSQR"
	timeline: string; // e.g. "June 2025 - Ongoing"
	type: string; // On-site | Remote | Freelance | Hybrid
	location: string;
	description: string;
	subDescriptions: string[];
	logo?: string; // Cloudinary URL
	current?: boolean; // marks the present role
	priority: number; // lower = shown first (most recent)
	wantToShow: boolean;
}

/** Display name combining role + company, matching the original timeline format. */
export function experienceName(exp: {
	role: string;
	company?: string;
}): string {
	return exp.company ? `${exp.role} - ${exp.company}` : exp.role;
}

// Seed used the first time Redis has no experiences stored.
export const defaultExperiences: Experience[] = [
	{
		id: 'intellisqr-fsd',
		role: 'Full Stack Developer',
		company: 'IntelliSQR',
		timeline: 'June 2025 - Ongoing',
		type: 'On-site',
		location: 'New Delhi, India',
		description:
			'Developed and deployed a peer-to-peer EV charging mobile app using React Native, successfully published on both the Google Play Store and Apple App Store, enabling users to share and access charging stations seamlessly',
		subDescriptions: [
			'Designed the database schema and developed the backend system using Node.js and PostgreSQL for an enterprise mobile app, enabling streamlined lead management, sales tracking, and secure access to training materials for ground workforce',
			'Led cloud migration from Azure to AWS, setting up and optimizing services including EC2, Lambda, S3, and CloudFront (CDN) to enhance scalability, reliability, and cost efficiency',
		],
		current: true,
		priority: 1,
		wantToShow: true,
	},
	{
		id: 'freelance-fsd',
		role: 'Full Stack Developer',
		company: 'Freelance',
		timeline: 'Jan 2025 - Aug 2025',
		type: 'Freelance',
		location: 'Remote',
		description:
			'Enhanced a full-stack application by optimizing database and code performance for scalability while initiating landing page development.',
		subDescriptions: [
			'Database Migration: Migrated PostgreSQL to use the Drizzle ORM, improving database efficiency and maintainability.',
			'Front-End Optimization: Improved React code to efficiently handle large datasets, enhancing performance and user experience.',
			'Back-End Refactoring: Refactored Node.js code to manage increased data volume, ensuring scalability and reliability.',
			"Landing Page Development: Currently designing and building the product's landing page to support marketing and user engagement.",
		],
		priority: 2,
		wantToShow: true,
	},
	{
		id: 'upwork-fsd',
		role: 'Full Stack Developer',
		company: 'Upwork Freelance',
		timeline: 'Oct 2024 - Jan 2025',
		type: 'Freelance',
		location: 'Remote',
		description:
			'Developed and deployed a full-stack financial dashboard and user management system with comprehensive documentation.',
		subDescriptions: [
			'Front-End Development: Converted Figma designs into functional React code, creating an interactive financial dashboard and user management interface.',
			'Back-End Development: Built a Node.js backend integrated with PostgreSQL to support data management and application functionality.',
			"Deployment: Successfully deployed the entire application on the client's virtual machine, ensuring operational readiness.",
			'Documentation: Created detailed documentation, including configuration, manual, dependencies, and database guides, to support client use and maintenance.',
		],
		priority: 3,
		wantToShow: true,
	},
	{
		id: 'intellisqr-associate',
		role: 'Associate Full Stack Developer',
		company: 'IntelliSQR',
		timeline: 'June 2024 - June 2025',
		type: 'On-site',
		location: 'Delhi, India',
		description:
			'Developed and deployed a full-stack eCommerce platform with integrated payment processing, automated communication systems, and robust cloud infrastructure.',
		subDescriptions: [
			'Deployed applications on Azure VM using Docker, established CI/CD pipelines, and configured Nginx as a reverse proxy for different services, ensuring efficient and reliable deployment.',
			'Integrated WhatsApp API into the application to facilitate automated user responses and enhance communication efficiency.',
			'Implemented Razorpay for seamless monthly subscription management and payment processing, optimizing the user experience.',
			'Developed a robust Node.js backend with PostgreSQL for an eCommerce platform, ensuring high performance and reliable data handling.',
		],
		priority: 4,
		wantToShow: true,
	},
];
