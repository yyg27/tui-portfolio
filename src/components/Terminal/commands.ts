// plain data and string helpers, no React, so `npm test` can run them under node
import { themes } from "../../data/themes.data.ts";
import { navigationItems } from "../../data/navigation.data.ts";
import { socialLinks } from "../../data/social.data.ts";

// "github", "linkedin", "mail", "cv en", "cv tr" open the same links as the hero buttons
export const links = Object.fromEntries(socialLinks.map(l => [l.label.toLowerCase(), l.href]));
export const linkCommands = Object.keys(links);

export const routes: Record<string, string> = { "/": "/", "cd": "/", "cd ~": "/", "cd ..": "/", "cd /": "/" };
for (const { label, href } of navigationItems) {
    const page = label.toLowerCase();
    routes[`/${page}`] = routes[page] = routes[`cd ${page}`] = routes[`cd /${page}`] = href;
}

export const completions = [...new Set([...Object.keys(routes), "/help", "help", "clear", "neofetch", "whoami", ...linkCommands, ...[...themes, "random"].flatMap(t => [`/theme ${t}`, `theme ${t}`])])];

// "/clear" is "clear" and "cd projects/" is "cd projects"; a lone "/" stays
export const normalize = (raw: string) => raw.trim().toLowerCase().replace(/(?<=\S)\/+$/, "").replace(/^\/(?=\w)/, "");

export function commonPrefix(words: string[]) {
    return words.reduce((a, b) => {
        let i = 0;
        while (i < a.length && a[i] === b[i]) i++;
        return a.slice(0, i);
    });
}
