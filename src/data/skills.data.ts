import { globe, pickaxe, processor, tux } from "./figures.ts";

export interface Skill {
    name: string;
    desc: string;
    // star position in %, placed to fit the group's figure
    x: number;
    y: number;
    label?: "left" | "right" | "below"; // where the name goes; above when unset
    from?: string;
    // public repos under github.com/yyg27 that use it
    projects?: string[];
}

export interface SkillGroup {
    category: string;
    // what the constellation depicts: an SVG path in the same 0-100 space as the stars
    figure?: string;
    // width / height of the figure's box, for a drawing that must not stretch; wide when unset
    ratio?: number;
    items: Skill[];
}

export const skillsData: SkillGroup[] = [
    {
        category: "Languages",
        figure: globe,
        ratio: 1,
        items: [
            { name: "C", desc: "Close to the metal, where it all starts.", x: 44, y: 86, label: "below", projects: ["raylib-blockblast"] },
            { name: "C#", desc: "Game and AR logic in Unity.", x: 18, y: 68, label: "left", from: "C", projects: ["AnimalsAR_mediapie", "PlanetsAR"] },
            { name: "Python", desc: "Tools, networking and machine learning.", x: 34, y: 44, label: "left", from: "C", projects: ["paletti", "custom_transport_protocol", "network_toolkit_and_rps_game", "multi_user_chat_app", "nasa-daily-cosmos"] },
            { name: "JavaScript", desc: "The language of the web, front and back.", x: 66, y: 56, label: "right", from: "C", projects: ["subscription-tracker", "paletti"] },
            { name: "TypeScript", desc: "JavaScript that catches mistakes early.", x: 62, y: 20, label: "right", from: "JavaScript", projects: ["tui-portfolio", "yildiz-fizyoterapi"] },
            { name: "PHP", desc: "Server-side web development.", x: 84, y: 36, label: "right", from: "JavaScript" },
            { name: "Bash", desc: "Scripts that set up and drive Linux systems.", x: 26, y: 16, label: "left", from: "Python", projects: ["yayy", "aptt", "yyg-arch-gnome-setup"] },
        ],
    },
    {
        category: "Frontend & Mobile",
        figure: "M8 12H68Q71 12 71 15V84Q71 87 68 87H8Q5 87 5 84V15Q5 12 8 12ZM5 21H71M9 16.5h1.5M13 16.5h1.5M17 16.5h1.5M26 16.5H64M79 32H93Q96 32 96 35V85Q96 88 93 88H79Q76 88 76 85V35Q76 32 79 32ZM83 36h6M82 84h8", // a browser window and a phone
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
        figure: "M16 20C16 7 84 7 84 20C84 33 16 33 16 20V76C16 89 84 89 84 76V20M16 48C16 61 84 61 84 48", // a database
        items: [
            { name: "NodeJS", desc: "JavaScript on the server.", x: 50, y: 86, label: "below", projects: ["subscription-tracker"] },
            { name: "Express.js", desc: "Small, direct HTTP APIs.", x: 16, y: 76, label: "left", from: "NodeJS", projects: ["subscription-tracker"] },
            { name: "NestJS", desc: "Structured, modular Node backends.", x: 16, y: 48, label: "left", from: "Express.js" },
            { name: "Laravel", desc: "Full-stack web apps in PHP.", x: 32, y: 11.5 },
            { name: "FastAPI", desc: "Typed HTTP APIs in Python.", x: 68, y: 11.5 },
            { name: "Prisma", desc: "Typed database access from a schema.", x: 84, y: 48, label: "right", from: "PostgreSQL" },
            { name: "Drizzle", desc: "SQL-like queries in TypeScript.", x: 84, y: 20, label: "right", from: "PostgreSQL" },
            { name: "PostgreSQL", desc: "The relational database to reach for.", x: 84, y: 76, label: "right", from: "NodeJS" },
            { name: "MongoDB", desc: "Document storage.", x: 50, y: 57.8, label: "right", from: "NodeJS", projects: ["subscription-tracker"] },
        ],
    },
    {
        category: "AI & Robotics",
        figure: processor,
        ratio: 1,
        items: [
            { name: "PyTorch", desc: "Training and running neural networks.", x: 46.5, y: 88.8, label: "right", projects: ["NLP_lora_finetuning", "NLP_insurance_agent"] },
            { name: "Hugging Face", desc: "Open models, fine-tuned with LoRA.", x: 12, y: 65.3, label: "left", from: "PyTorch", projects: ["NLP_lora_finetuning", "NLP_insurance_agent"] },
            { name: "LangChain", desc: "Agents that answer from documents.", x: 23.6, y: 11.9, label: "left", from: "Hugging Face", projects: ["NLP_insurance_agent"] },
            { name: "MediaPipe", desc: "Real-time hand tracking.", x: 88.8, y: 52.2, label: "right", from: "PyTorch", projects: ["AnimalsAR_mediapie"] },
            { name: "ROS", desc: "A robot that explores on its own.", x: 88.8, y: 24.3, label: "right", from: "MediaPipe", projects: ["eva-unit-01-autonomous-exploration"] },
        ],
    },
    {
        category: "Game Dev & XR",
        figure: pickaxe, // a nod to Minecraft
        ratio: 1,
        items: [
            { name: "Unity", desc: "3D, AR and interactive scenes.", x: 88.1, y: 15.4, label: "left", from: "Raylib", projects: ["AnimalsAR_mediapie", "PlanetsAR"] },
            { name: "Raylib", desc: "A game written from scratch in C.", x: 11.9, y: 91.5, label: "right", projects: ["raylib-blockblast"] },
        ],
    },
    {
        category: "Systems & Tools",
        figure: tux,
        ratio: 0.83,
        items: [
            { name: "Linux", desc: "Daily driver, from Ubuntu to Arch.", x: 50, y: 90, label: "below", projects: ["yayy", "aptt", "yyg-arch-gnome-setup", "paletti"] },
            { name: "Git", desc: "The history behind every project here.", x: 67, y: 77, label: "right", from: "Linux", projects: ["tui-portfolio"] },
            { name: "Docker", desc: "The same environment everywhere.", x: 33, y: 35, label: "left", from: "Linux" },
            { name: "GitHub Actions", desc: "Checks that run on every push.", x: 73, y: 57, label: "right", from: "Git", projects: ["paletti", "yyg-arch-gnome-setup"] },
            { name: "Jest", desc: "Automated tests for JavaScript.", x: 67, y: 35, label: "right", from: "GitHub Actions" },
        ],
    },
];
