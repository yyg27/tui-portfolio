import { useState, useEffect } from "react";
import styles from "./Projects.module.css";
import { readStorage, writeStorage } from "../../utils/storage";

// only what GitHub gives us; the settings below are applied on every render, so editing them never needs a fresh cache
interface Repo {
    name: string;
    description: string;
    html_url: string;
    language: string;
    visibility: string;
}

const FEATURED_PROJECTS = [
    { name: "tui-portfolio", customDescription: "You are now viewing this project" },
    { name: "yildiz-fizyoterapi", demo: "https://yildiz-fizyoterapi.vercel.app" },
    { name: "paletti"},
    { name: "manbun"},
    { name: "eva-unit-01-autonomous-exploration", demo: "https://youtu.be/B3kIkYV0qb4" },
    { name: "custom_transport_protocol"},
    { name: "NLP_insurance_agent"},
    { name: "NLP_lora_finetuning"},
    { name: "AnimalsAR_mediapie"},
    { name: "network_toolkit_and_rps_game"},
    { name: "multi_user_chat_app"},
    { name: "PlanetsAR"},
    { name: "network_diagnostic_and_tool_package"},
    { name: "yayy"},
    { name: "aptt"},
    { name: "skyrim-vscode-theme", demo: "https://marketplace.visualstudio.com/items?itemName=yyg27.skyrim-vscode-theme" },
    { name: "redemption-vscode-theme", demo: "https://marketplace.visualstudio.com/items?itemName=yyg27.redemption-vscode-theme" },
    { name: "subscription-tracker"},
    { name: "nasa-daily-cosmos"},
    { name: "yyg-arch-gnome-setup"},
    { name: "raylib-blockblast"},
];

export default function Projects() {
    // null while loading; kept for the session because GitHub allows 60 unauthenticated requests an hour per IP
    const [repos, setRepos] = useState<Repo[] | null>(() => {
        try {
            return JSON.parse(readStorage("repos", "sessionStorage") ?? "null");
        } catch {
            return null; // a broken cache just means fetching again
        }
    });
    const [isGrid, setIsGrid] = useState(true);

    useEffect(() => {
        if (repos) return;
        // a stalled connection ends in the plain cards too
        fetch("https://api.github.com/users/yyg27/repos?per_page=100", { signal: AbortSignal.timeout(6000) })
            .then(res => res.ok ? res.json() : Promise.reject(res))
            .then(data => {
                if (!Array.isArray(data)) return setRepos([]);

                // every repo, not just the featured ones, so a project added to the list shows up without a fresh cache
                const all: Repo[] = data.map(({ name, description, html_url, language, visibility }: Repo) => ({ name, description, html_url, language, visibility }));

                writeStorage("repos", JSON.stringify(all), "sessionStorage");
                setRepos(all);
            })
            .catch(err => {
                console.error(err);
                setRepos([]);
            });
    }, [repos]);

    if (!repos) {
        return <div className={styles.loading}>[SYS] FETCHING_GITHUB_REPOS...</div>;
    }

    const cards = FEATURED_PROJECTS.flatMap(config => {
        // no answer from GitHub: plain cards that still link to the repos
        const found = repos.length
            ? repos.find(r => r.name === config.name)
            : { name: config.name, description: "", html_url: `https://github.com/yyg27/${config.name}`, language: "", visibility: "public" };
        return found ? [{
            ...found,
            description: config.customDescription || found.description,
            // set by hand: a repo's GitHub website field is not always a public demo (a login page, the upstream project)
            demo: "demo" in config ? config.demo : undefined,
        }] : [];
    });

    // a renamed or deleted repo would drop its card without a word
    if (import.meta.env.DEV && repos.length) {
        const missing = FEATURED_PROJECTS.filter(c => !repos.some(r => r.name === c.name)).map(c => c.name);
        if (missing.length) console.warn("featured repos not on GitHub:", missing);
    }

    return (
        <div>
            <div className={styles.controls}>
                <span className={styles.title}>/projects</span>
                <button onClick={() => setIsGrid(!isGrid)} className={styles.layoutBtn}>
                    [ {isGrid ? 'LIST' : 'GRID'} ]
                </button>
            </div>
            <section className={`${styles.projectsContainer} ${isGrid ? styles.grid : styles.list}`}>
            {cards.map(repo => (
                <div key={repo.name} className={styles.repoCard}>
                    <div className={styles.repoHeader}>
                        <a href={repo.html_url} target="_blank" rel="noreferrer" className={styles.repoName}>
                            {repo.name}
                        </a>
                        <span className={styles.repoVisibility}>{repo.visibility}</span>
                    </div>
                    {repo.description && (
                        <div className={styles.repoDescription}>
                            {repo.description}
                        </div>
                    )}
                    <div className={styles.repoFooter}>
                        {repo.language && (
                            <div className={styles.repoLang}>
                                <div className={styles.langColor}></div>
                                <span>{repo.language}</span>
                            </div>
                        )}
                        {repo.demo && (
                            <a href={repo.demo} target="_blank" rel="noreferrer" className={styles.demoLink}>[ DEMO ]</a>
                        )}
                    </div>
                </div>
            ))}
        </section>
        </div>
    );
}
