import { useState, useEffect } from "react";
import styles from "./Projects.module.css";
import { readStorage, writeStorage } from "../../utils/storage";

interface Repo {
    id: number;
    name: string;
    description: string;
    html_url: string;
    language: string;
    visibility: string;
}

const FEATURED_PROJECTS = [
    { name: "tui-portfolio", customDescription: "You are now viewing this project" },
    { name: "manbun"},
    { name: "paletti"},
    { name: "yildiz-fizyoterapi"},
    { name: "yayy"},
    { name: "aptt"},
    { name: "nasa-daily-cosmos"},
    { name: "eva-unit-01-autonomous-exploration"},
    { name: "PlanetsAR"},
    { name: "network_diagnostic_and_tool_package"},
    { name: "custom_transport_protocol"},
    { name: "multi_user_chat_app"},
    { name: "network_toolkit_and_rps_game"},
    { name: "subscription-tracker"},
    { name: "NLP_insurance_agent"},
    { name: "NLP_lora_finetuning"},
    { name: "AnimalsAR_mediapie"},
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
        fetch("https://api.github.com/users/yyg27/repos?per_page=100")
            .then(res => res.ok ? res.json() : Promise.reject(res))
            .then(data => {
                if (!Array.isArray(data)) return setRepos([]);

                const filtered = FEATURED_PROJECTS.flatMap(config => {
                    const found = data.find((r: Repo) => r.name === config.name);
                    return found ? [{
                        ...found,
                        description: config.customDescription || found.description
                    }] : [];
                });

                writeStorage("repos", JSON.stringify(filtered), "sessionStorage");
                setRepos(filtered);
            })
            .catch(err => {
                console.error(err);
                setRepos([]);
            });
    }, [repos]);

    if (!repos) {
        return <div className={styles.loading}>[SYS] FETCHING_GITHUB_REPOS...</div>;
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
            {repos.map(repo => (
                <div key={repo.id} className={styles.repoCard}>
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
                    </div>
                </div>
            ))}
            {repos.length === 0 && <div className={styles.loading}>[ERR] GITHUB_API_UNREACHABLE. See <a href="https://github.com/yyg27" target="_blank" rel="noreferrer">github.com/yyg27</a></div>}
        </section>
        </div>
    );
}
