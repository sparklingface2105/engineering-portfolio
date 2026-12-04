import { Project } from "../types/project";

export const projects: Project[] = [
    {
        id: "finpilot",
        title: "FinPilot",
        domain: "FinTech",
        description: "Intelligent payment risk and investigation platform.",
        status: "planned",
        technologies: ["Python", "FastAPI", "ML", "SQL"],
    },
    {
        id: "agentforge",
        title: "AgentForge",
        domain: "AI Infrastructure",
        description: "Agent development, evaluation and reliability platform.",
        status: "planned",
        technologies: ["LLMs", "Agents", "Python"],
    },
    {
        id: "opspilot",
        title: "OpsPilot AI",
        domain: "Enterprise SaaS",
        description: "AI-powered customer operations platform.",
        status: "planned",
        technologies: ["RAG", "Next.js", "PostgreSQL"],
    },
    {
        id: "alphalab",
        title: "AlphaLab",
        domain: "Quantitative Research",
        description: "Reproducible quantitative research laboratory.",
        status: "planned",
        technologies: ["Statistics", "Python", "ML"],
    },
    {
        id: "chronos",
        title: "Chronos",
        domain: "High-performance Systems",
        description: "Deterministic event-processing and simulation engine.",
        status: "planned",
        technologies: ["C++", "Concurrency", "Systems"],
    },
    {
        id: "strategyos",
        title: "StrategyOS",
        domain: "Digital Consulting",
        description: "Business transformation and decision intelligence.",
        status: "planned",
        technologies: ["AI", "Analytics", "Optimization"],
    },
];