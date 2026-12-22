export interface Skill {
    name: string;
    desc: string;
    // public repos under github.com/yyg27 that use it
    projects?: string[];
}

export interface SkillGroup {
    category: string;
    items: Skill[];
}

export const skillsData: SkillGroup[] = [
    {
        category: "Languages",
        items: [
            { name: "C", desc: "Close to the metal, where it all starts.", projects: ["raylib-blockblast"] },
            { name: "C#", desc: "Game and AR logic in Unity.", projects: ["AnimalsAR_mediapie", "PlanetsAR"] },
            { name: "Python", desc: "Tools, networking and machine learning.", projects: ["paletti", "custom_transport_protocol", "network_toolkit_and_rps_game", "multi_user_chat_app", "nasa-daily-cosmos"] },
            { name: "JavaScript", desc: "The language of the web, front and back.", projects: ["subscription-tracker", "paletti"] },
            { name: "TypeScript", desc: "JavaScript that catches mistakes early.", projects: ["tui-portfolio", "yildiz-fizyoterapi"] },
            { name: "PHP", desc: "Server-side web development." },
            { name: "Bash", desc: "Scripts that set up and drive Linux systems.", projects: ["yayy", "aptt", "yyg-arch-gnome-setup"] },
        ],
    },
    {
        category: "Frontend & Mobile",
        items: [
            { name: "HTML5", desc: "The structure under every page.", projects: ["tui-portfolio", "multi_user_chat_app"] },
            { name: "CSS", desc: "Layout, themes and motion.", projects: ["tui-portfolio", "yildiz-fizyoterapi"] },
            { name: "TailwindCSS", desc: "Utility classes instead of custom stylesheets.", projects: ["yildiz-fizyoterapi", "subscription-tracker"] },
            { name: "React", desc: "Interfaces built from components.", projects: ["tui-portfolio", "yildiz-fizyoterapi", "subscription-tracker"] },
            { name: "React Native", desc: "React for iOS and Android." },
            { name: "NextJS", desc: "React with routing and server rendering.", projects: ["yildiz-fizyoterapi"] },
            { name: "Expo", desc: "Build and ship React Native apps." },
        ],
    },
    {
        category: "Backend & Databases",
        items: [
            { name: "NodeJS", desc: "JavaScript on the server.", projects: ["subscription-tracker"] },
            { name: "Express.js", desc: "Small, direct HTTP APIs.", projects: ["subscription-tracker"] },
            { name: "NestJS", desc: "Structured, modular Node backends." },
            { name: "Laravel", desc: "Full-stack web apps in PHP." },
            { name: "FastAPI", desc: "Typed HTTP APIs in Python." },
            { name: "Prisma", desc: "Typed database access from a schema." },
            { name: "Drizzle", desc: "SQL-like queries in TypeScript." },
            { name: "PostgreSQL", desc: "The relational database to reach for." },
            { name: "MongoDB", desc: "Document storage.", projects: ["subscription-tracker"] },
        ],
    },
    {
        category: "AI & Robotics",
        items: [
            { name: "PyTorch", desc: "Training and running neural networks.", projects: ["NLP_lora_finetuning", "NLP_insurance_agent"] },
            { name: "Hugging Face", desc: "Open models, fine-tuned with LoRA.", projects: ["NLP_lora_finetuning", "NLP_insurance_agent"] },
            { name: "LangChain", desc: "Agents that answer from documents.", projects: ["NLP_insurance_agent"] },
            { name: "MediaPipe", desc: "Real-time hand tracking.", projects: ["AnimalsAR_mediapie"] },
            { name: "ROS", desc: "A robot that explores on its own.", projects: ["eva-unit-01-autonomous-exploration"] },
        ],
    },
    {
        category: "Game Dev & XR",
        items: [
            { name: "Unity", desc: "3D, AR and interactive scenes.", projects: ["AnimalsAR_mediapie", "PlanetsAR"] },
            { name: "Raylib", desc: "A game written from scratch in C.", projects: ["raylib-blockblast"] },
        ],
    },
    {
        category: "Systems & Tools",
        items: [
            { name: "Linux", desc: "Daily driver, from Ubuntu to Arch.", projects: ["yayy", "aptt", "yyg-arch-gnome-setup", "paletti"] },
            { name: "Git", desc: "The history behind every project here.", projects: ["tui-portfolio"] },
            { name: "Docker", desc: "The same environment everywhere." },
            { name: "GitHub Actions", desc: "Checks that run on every push.", projects: ["paletti", "yyg-arch-gnome-setup"] },
            { name: "Jest", desc: "Automated tests for JavaScript." },
        ],
    },
];
