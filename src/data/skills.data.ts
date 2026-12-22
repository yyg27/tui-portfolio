export interface Skill {
    name: string;
    desc: string;
    // star position, in % of the tree's box
    x: number;
    y: number;
    label?: "left" | "right" | "below"; // where the name goes; above when unset
    from?: string;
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
            { name: "C", desc: "Close to the metal, where it all starts.", x: 50, y: 78, label: "right", projects: ["raylib-blockblast"] },
            { name: "C#", desc: "Game and AR logic in Unity.", x: 67, y: 28, from: "C", projects: ["AnimalsAR_mediapie", "PlanetsAR"] },
            { name: "Python", desc: "Tools, networking and machine learning.", x: 50, y: 14, from: "C", projects: ["paletti", "custom_transport_protocol", "network_toolkit_and_rps_game", "multi_user_chat_app", "nasa-daily-cosmos"] },
            { name: "JavaScript", desc: "The language of the web, front and back.", x: 74, y: 52, label: "right", from: "C", projects: ["subscription-tracker", "paletti"] },
            { name: "TypeScript", desc: "JavaScript that catches mistakes early.", x: 87, y: 26, from: "JavaScript", projects: ["tui-portfolio", "yildiz-fizyoterapi"] },
            { name: "PHP", desc: "Server-side web development.", x: 30, y: 30, from: "C" },
            { name: "Bash", desc: "Scripts that set up and drive Linux systems.", x: 15, y: 50, from: "C", projects: ["yayy", "aptt", "yyg-arch-gnome-setup"] },
        ],
    },
    {
        category: "Frontend & Mobile",
        items: [
            { name: "HTML5", desc: "The structure under every page.", x: 34, y: 77, label: "right", projects: ["tui-portfolio", "multi_user_chat_app"] },
            { name: "CSS", desc: "Layout, themes and motion.", x: 34, y: 60, label: "left", from: "HTML5", projects: ["tui-portfolio", "yildiz-fizyoterapi"] },
            { name: "TailwindCSS", desc: "Utility classes instead of custom stylesheets.", x: 17, y: 42, from: "CSS", projects: ["yildiz-fizyoterapi", "subscription-tracker"] },
            { name: "React", desc: "Interfaces built from components.", x: 52, y: 46, label: "below", from: "CSS", projects: ["tui-portfolio", "yildiz-fizyoterapi", "subscription-tracker"] },
            { name: "React Native", desc: "React for iOS and Android.", x: 86, y: 66, label: "below", from: "React" },
            { name: "NextJS", desc: "React with routing and server rendering.", x: 40, y: 31, from: "React", projects: ["yildiz-fizyoterapi"] },
            { name: "Expo", desc: "Build and ship React Native apps.", x: 86, y: 46, from: "React Native" },
        ],
    },
    {
        category: "Backend & Databases",
        items: [
            { name: "NodeJS", desc: "JavaScript on the server.", x: 16, y: 76, label: "below", projects: ["subscription-tracker"] },
            { name: "Express.js", desc: "Small, direct HTTP APIs.", x: 16, y: 48, label: "right", from: "NodeJS", projects: ["subscription-tracker"] },
            { name: "NestJS", desc: "Structured, modular Node backends.", x: 16, y: 20, from: "Express.js" },
            { name: "Laravel", desc: "Full-stack web apps in PHP.", x: 50, y: 10 },
            { name: "FastAPI", desc: "Typed HTTP APIs in Python.", x: 50, y: 30, label: "below" },
            { name: "Prisma", desc: "Typed database access from a schema.", x: 84, y: 48, label: "left", from: "PostgreSQL" },
            { name: "Drizzle", desc: "SQL-like queries in TypeScript.", x: 84, y: 20, from: "PostgreSQL" },
            { name: "PostgreSQL", desc: "The relational database to reach for.", x: 84, y: 76, label: "below" },
            { name: "MongoDB", desc: "Document storage.", x: 50, y: 86, label: "below", from: "NodeJS", projects: ["subscription-tracker"] },
        ],
    },
    {
        category: "AI & Robotics",
        items: [
            { name: "PyTorch", desc: "Training and running neural networks.", x: 50, y: 88, label: "right", projects: ["NLP_lora_finetuning", "NLP_insurance_agent"] },
            { name: "Hugging Face", desc: "Open models, fine-tuned with LoRA.", x: 24, y: 68, label: "left", from: "PyTorch", projects: ["NLP_lora_finetuning", "NLP_insurance_agent"] },
            { name: "LangChain", desc: "Agents that answer from documents.", x: 24, y: 30, from: "Hugging Face", projects: ["NLP_insurance_agent"] },
            { name: "MediaPipe", desc: "Real-time hand tracking.", x: 76, y: 68, label: "right", from: "PyTorch", projects: ["AnimalsAR_mediapie"] },
            { name: "ROS", desc: "A robot that explores on its own.", x: 76, y: 30, from: "MediaPipe", projects: ["eva-unit-01-autonomous-exploration"] },
        ],
    },
    {
        category: "Game Dev & XR",
        items: [
            { name: "Unity", desc: "3D, AR and interactive scenes.", x: 71, y: 38, from: "Raylib", projects: ["AnimalsAR_mediapie", "PlanetsAR"] },
            { name: "Raylib", desc: "A game written from scratch in C.", x: 29, y: 38, projects: ["raylib-blockblast"] },
        ],
    },
    {
        category: "Systems & Tools",
        items: [
            { name: "Linux", desc: "Daily driver, from Ubuntu to Arch.", x: 50, y: 75, label: "below", projects: ["yayy", "aptt", "yyg-arch-gnome-setup", "paletti"] },
            { name: "Git", desc: "The history behind every project here.", x: 17, y: 61, label: "left", from: "Linux", projects: ["tui-portfolio"] },
            { name: "Docker", desc: "The same environment everywhere.", x: 77, y: 69, label: "right", from: "Linux" },
            { name: "GitHub Actions", desc: "Checks that run on every push.", x: 35, y: 32, label: "left", from: "Git", projects: ["paletti", "yyg-arch-gnome-setup"] },
            { name: "Jest", desc: "Automated tests for JavaScript.", x: 52, y: 8, from: "GitHub Actions" },
        ],
    },
];
