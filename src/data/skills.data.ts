export interface SkillGroup {
    category: string;
    items: string[];
}

export const skillsData: SkillGroup[] = [
    { 
        category: "Languages", 
        items: [
            "C",
            "C#",
            "Python",
            "JavaScript",
            "TypeScript",
            "PHP",
            "Bash"
        ]
    },
    { 
        category: "Frontend & Mobile", 
        items: [
            "HTML5",
            "CSS",
            "TailwindCSS",
            "React",
            "React Native",
            "NextJS",
            "Expo"
        ]
    },
    { 
        category: "Backend & Databases", 
        items: [
            "NodeJS",
            "Express.js",
            "NestJS",
            "Laravel",
            "FastAPI",
            "Prisma",
            "Drizzle",
            "PostgreSQL",
            "MongoDB"
        ]
    },
    { 
        category: "AI & Robotics", 
        items: [
            "PyTorch",
            "Hugging Face",
            "LangChain",
            "MediaPipe",
            "ROS"
        ]
    },
    { 
        category: "Game Dev & XR", 
        items: [
            "Unity",
            "Raylib"
        ]
    },
    { 
        category: "Systems & Tools", 
        items: [
            "Linux",
            "Git",
            "Docker",
            "GitHub Actions",
            "Jest"
        ]
    }
];
