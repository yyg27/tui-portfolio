import { skillsData } from "./skills.data";

export const systemInfo = [
    {
        label: "User",
        value: "Yusuf Yiğit Gültekin",
    },
    {
        label: "Role",
        value: "Web & Mobile Developer",
    },
    {
        label: "Study",
        value: "Computer Engineering",
    },
    {
        label: "University",
        value: "Çukurova University",
        
    },
    {
        label: "Location",
        value: "Adana, Turkey",
    },
    {
        label: "Spoken",
        value: "Turkish, English",
    },
    {
        label: "OS",
        value: "Arch-based Linux, Debian-based Linux",
    },
    // the same groups as the Skills page, so the two never disagree
    ...skillsData.map(g => ({ label: g.category, value: g.items.map(i => i.name).join(", ") })),
    {
        label: "Editor",
        value: "Visual Studio Code",
    },
    {
        label: "Shell",
        value: "zsh, bash",
    },
    {
        label: "Desktop Environment",
        value: "GNOME, Hyprland",
    },
    {
        label: "Terminal",
        value: "GNOME Console",
    },
    
];
