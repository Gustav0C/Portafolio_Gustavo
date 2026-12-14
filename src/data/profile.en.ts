import { profileData as original, type ProfileData } from "./profile";
import { routes } from "@/lib/i18n";

const principles = {
	arch: ["ARCHITECTURE & STRICT TYPES", "I use Clean Architecture to separate presentation from domain logic and strict TypeScript to catch mistakes at compile time."],
	ai: ["AI AS A DEVELOPMENT TOOL", "I use agents such as OpenCode and Claude Code to speed up delivery without relaxing code review or quality standards."],
	testing: ["TESTING & RELIABILITY", "I use Vitest and Testing Library to drive development. Unit and integration tests help catch regressions before deployment."],
	performance: ["PRAGMATISM & PERFORMANCE", "I prioritize Core Web Vitals, server rendering, small bundles and readable code over premature abstractions."],
};
const skills = {
	frontend: ["FRONTEND & INTERFACES", "Reactive interfaces, SSR, partial prerendering, accessible component architecture and terminal design."],
	backend: ["BACKEND & DATA", "Distributed services, typed APIs, authentication and relational databases."],
	ai: ["AI & AUTONOMOUS SYSTEMS", "Software engineering agents, orchestration and workflow automation."],
	devops: ["DEVOPS & QUALITY", "Reproducible environments, automated tests and continuous deployment infrastructure."],
};

export const englishProfile: ProfileData = {
	...original,
	location: "Ica, Peru",
	status: "AVAILABLE FOR PROJECTS",
	bio: "I’m a software engineer focused on React, Next.js and TypeScript. I use Clean Architecture, testing and strongly typed systems to build maintainable applications. I integrate AI agents and high-performance APIs to keep workflows fast and predictable.",
	telemetry: [
		original.telemetry[0],
		{ label: "APPROACH:", value: "Clean Architecture · Strict typing · Modularity" },
		{ label: "QUALITY:", value: "Test-driven development · Flat terminal UI · Regression prevention" },
		{ label: "LOCATION:", value: "Ica, Peru (GMT-5) · Remote / Hybrid" },
	],
	links: original.links.map(link => {
		if (link.id === "contacto") return { ...link, url: routes.contact.en, label: "Contact" };
		if (link.id === "proyectos") return { ...link, url: routes.projects.en, label: "Projects" };
		return link;
	}),
	principles: original.principles.map(item => {
		const [title, description] = principles[item.id as keyof typeof principles];
		return { ...item, title, description };
	}),
	skills: original.skills.map(item => {
		const [title, description] = skills[item.id as keyof typeof skills];
		return { ...item, title, description, skills: item.skills.map(skill =>
			skill.icon === "agent" ? { ...skill, name: "Autonomous agents" } : skill) };
	}),
	experience: [
		{
			...original.experience[0], role: "Full Stack Developer & Web Consultant", company: "Independent and freelance projects",
			period: "2024 – Present", location: "Remote / Ica, Peru",
			highlights: [
				"Build web applications with Next.js App Router, React 19 and TypeScript, focusing on WCAG 2.2 accessibility and technical SEO.",
				"Design modular systems with typed APIs, secure authentication and relational storage using PostgreSQL and Supabase.",
				"Integrate AI agents and automate development workflows to improve delivery speed and quality.",
			],
		},
		{
			...original.experience[1], role: "Frontend & Web Developer", company: "Web development and digital solutions", location: "Peru",
			highlights: [
				"Developed responsive interfaces and modular components with JavaScript, React and Node.js.",
				"Integrated third-party REST APIs, managed state and tested key components.",
				"Improved usability, load times and cross-browser compatibility.",
			],
		},
	],
	education: [
		{ id: "edu-carrera", title: "Software Development Technology", institution: "Higher technical education", period: "2024 – Present",
			description: "Software engineering, algorithms, data structures, relational database design, architecture patterns and agile methods." },
		{ id: "edu-continua", title: "Independent study", institution: "Open source and developer communities", period: "Ongoing",
			description: "Clean Architecture, practical domain-driven design, Next.js internals, AI agents, web accessibility and performance." },
	],
};
