export interface Skill {
    name: string;
    desc: string;
}

export interface SkillGroup {
    category: string;
    items: Skill[];
}

export const skillsData: SkillGroup[] = [
    {
        category: "Languages",
        items: [
            { name: "C", desc: "Close to the metal, where it all starts." },
            { name: "C#", desc: "Game and AR logic in Unity." },
            { name: "Python", desc: "Tools, networking and machine learning." },
            { name: "JavaScript", desc: "The language of the web, front and back." },
            { name: "TypeScript", desc: "JavaScript that catches mistakes early." },
            { name: "PHP", desc: "Server-side web development." },
            { name: "Bash", desc: "Scripts that set up and drive Linux systems." },
        ],
    },
    {
        category: "Frontend & Mobile",
        items: [
            { name: "HTML5", desc: "The structure under every page." },
            { name: "CSS", desc: "Layout, themes and motion." },
            { name: "TailwindCSS", desc: "Utility classes instead of custom stylesheets." },
            { name: "React", desc: "Interfaces built from components." },
            { name: "React Native", desc: "React for iOS and Android." },
            { name: "NextJS", desc: "React with routing and server rendering." },
            { name: "Expo", desc: "Build and ship React Native apps." },
        ],
    },
    {
        category: "Backend & Databases",
        items: [
            { name: "NodeJS", desc: "JavaScript on the server." },
            { name: "Express.js", desc: "Small, direct HTTP APIs." },
            { name: "NestJS", desc: "Structured, modular Node backends." },
            { name: "Laravel", desc: "Full-stack web apps in PHP." },
            { name: "FastAPI", desc: "Typed HTTP APIs in Python." },
            { name: "Prisma", desc: "Typed database access from a schema." },
            { name: "Drizzle", desc: "SQL-like queries in TypeScript." },
            { name: "PostgreSQL", desc: "The relational database to reach for." },
            { name: "MongoDB", desc: "Document storage." },
        ],
    },
    {
        category: "AI & Robotics",
        items: [
            { name: "PyTorch", desc: "Training and running neural networks." },
            { name: "Hugging Face", desc: "Open models, fine-tuned with LoRA." },
            { name: "LangChain", desc: "Agents that answer from documents." },
            { name: "MediaPipe", desc: "Real-time hand tracking." },
            { name: "ROS", desc: "A robot that explores on its own." },
        ],
    },
    {
        category: "Game Dev & XR",
        items: [
            { name: "Unity", desc: "3D, AR and interactive scenes." },
            { name: "Raylib", desc: "A game written from scratch in C." },
        ],
    },
    {
        category: "Systems & Tools",
        items: [
            { name: "Linux", desc: "Daily driver, from Ubuntu to Arch." },
            { name: "Git", desc: "The history behind every project here." },
            { name: "Docker", desc: "The same environment everywhere." },
            { name: "GitHub Actions", desc: "Checks that run on every push." },
            { name: "Jest", desc: "Automated tests for JavaScript." },
        ],
    },
];
