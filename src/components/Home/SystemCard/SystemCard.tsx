import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import styles from "./SystemCard.module.css";
import { systemInfo } from "../../../data/system.data";

// neofetch's colour row, drawn from the current theme so it changes with it
const PALETTE = ["--background", "--surface", "--border", "--muted", "--text", "--heading", "--accent", "--accent-2, var(--accent)"];

// the sidebar menu and the /theme command both set this attribute
const watchTheme = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
};
const currentTheme = () => document.documentElement.getAttribute("data-theme") ?? "";

export default function SystemCard() {
    const theme = useSyncExternalStore(watchTheme, currentTheme);
    const [asciiPortrait, setAsciiPortrait] = useState("Loading portrait...");
    const portraitRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetch("/portrait.txt")
            .then((res) => {
                if (!res.ok) throw new Error("Could not load portrait.txt");
                return res.text();
            })
            .then((text) => setAsciiPortrait(text))
            .catch(() => setAsciiPortrait("Failed to load portrait.txt"));
    }, []);

    useEffect(() => {
        if (portraitRef.current) {
            const el = portraitRef.current;
            const targetX = el.scrollWidth * 0.7 - el.clientWidth / 2;
            el.scrollLeft = Math.max(0, targetX);
        }
    }, [asciiPortrait]);

    return (
        <section className={styles.systemCard}>
            <div ref={portraitRef} className={styles.portrait} aria-hidden="true">
                <pre>{asciiPortrait}</pre>
            </div>

            <div className={styles.content}>
                <h1 className={styles.fastfetchHeader}>
                    <span style={{color: 'var(--accent)'}}>yyg27</span>@<span style={{color: 'var(--accent)'}}>portfolio</span>
                    <span className={styles.cursor}>█</span>
                </h1>
                <div className={styles.separator}>-------------------------</div>
                
                <div className={styles.fastfetchInfo}>
                    {systemInfo.map((info) => (
                        <div key={info.label} className={styles.infoRow}>
                            <span className={styles.label}>{info.label}:</span>
                            <span className={styles.value}>{info.value}</span>
                        </div>
                    ))}
                    {theme && (
                        <div className={styles.infoRow}>
                            <span className={styles.label}>Theme:</span>
                            <span className={styles.value}>{theme}</span>
                        </div>
                    )}
                </div>

                <div className={styles.palette} aria-hidden="true">
                    {PALETTE.map(v => <span key={v} style={{ background: `var(${v})` }} />)}
                </div>
            </div>
        </section>
    );
}