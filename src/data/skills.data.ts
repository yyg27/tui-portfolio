export interface Skill {
    name: string;
}

export interface SkillGroup {
    category: string;
    items: Skill[];
}

export const skillsData: SkillGroup[] = [
    { 
        category: "LANGUAGES", 
        items: [
            { name: "C" },
            { name: "C#" },
            { name: "Python" },
            { name: "JavaScript" },
            { name: "TypeScript" },
            { name: "PHP" },
            { name: "Bash" }
        ]
    },
    { 
        category: "FRONTEND & MOBILE", 
        items: [
            { name: "HTML5" },
            { name: "CSS" },
            { name: "TailwindCSS" },
            { name: "React" },
            { name: "React Native" },
            { name: "NextJS" },
            { name: "Expo" }
        ]
    },
    { 
        category: "BACKEND & DATABASES", 
        items: [
            { name: "NodeJS" },
            { name: "Express.js" },
            { name: "NestJS" },
            { name: "Laravel" },
            { name: "FastAPI" },
            { name: "Prisma" },
            { name: "Drizzle" },
            { name: "PostgreSQL" },
            { name: "MongoDB" }
        ]
    },
    { 
        category: "AI & ROBOTICS", 
        items: [
            { name: "PyTorch" },
            { name: "Hugging Face" },
            { name: "LangChain" },
            { name: "MediaPipe" },
            { name: "ROS" }
        ]
    },
    { 
        category: "GAME DEV & XR", 
        items: [
            { name: "Unity" },
            { name: "Raylib" }
        ]
    },
    { 
        category: "SYSTEMS & TOOLS", 
        items: [
            { name: "Linux" },
            { name: "Git" },
            { name: "Docker" },
            { name: "GitHub Actions" },
            { name: "Jest" }
        ]
    }
];
