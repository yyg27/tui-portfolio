import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./Skills.module.css";
import { skillsData } from "../../data/skills.data";

const total = skillsData.reduce((n, group) => n + group.items.length, 0);

// deterministic 0..1, so the sky looks the same on every visit
const rand = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;
const DUST = Array.from({ length: 90 }, (_, i) => ({ x: rand(i + 1) * 100, y: rand(i + 200) * 100, r: 1 + rand(i + 400) }));

// one tree fills the screen and you turn to the next, like the skill screen in Skyrim
export default function Skills() {
    const sky = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);
    const [selected, setSelected] = useState("");

    const group = skillsData[active];
    const skill = group.items.find(s => s.name === selected);

    // the scroll position decides which tree is active, so swipes, keys and buttons all agree
    const treeWidth = () => (sky.current!.firstElementChild as HTMLElement).offsetWidth;
    const onScroll = () => {
        const i = Math.round(sky.current!.scrollLeft / treeWidth());
        if (skillsData[i]) setActive(i); // a resize or an overscroll can point past the trees for a moment
    };
    const goTo = (i: number) => {
        sky.current!.scrollTo({ left: ((i + skillsData.length) % skillsData.length) * treeWidth() });
    };

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return; // alt+left is the browser's Back
            if (e.target instanceof HTMLInputElement && e.target.value) return; // moving the terminal's caret
            e.preventDefault();
            goTo(active + (e.key === "ArrowRight" ? 1 : -1));
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }); // every render: the handler needs the current tree

    return (
        <section className={styles.skillsContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Skills</h1>
                <p className={styles.subtitle}>{total} stars across {skillsData.length} constellations</p>
            </header>

            <div className={styles.stage} style={{ "--active": active } as CSSProperties}>
                <div className={styles.nebula} aria-hidden="true">
                    {DUST.map((d, i) => <i key={i} style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.r, height: d.r }} />)}
                </div>
                <div ref={sky} className={styles.sky} onScroll={onScroll}>
                    {skillsData.map((g, gi) => (
                        <section key={g.category} aria-label={g.category} className={`${styles.tree} ${gi === active ? styles.activeTree : ""}`}>
                            <div className={`${styles.canvas} ${g.ratio ? styles.fixedRatio : ""}`} style={{ "--ratio": g.ratio } as CSSProperties}>
                            {g.figure && <svg className={styles.figure} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={g.figure} /></svg>}
                            <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                                {g.items.map(s => {
                                    const parent = g.items.find(p => p.name === s.from);
                                    const lit = gi === active && skill && (s === skill || parent === skill);
                                    return parent && <line key={s.name} className={lit ? styles.litLine : ""} x1={parent.x} y1={parent.y} x2={s.x} y2={s.y} />;
                                })}
                            </svg>
                            {g.items.map((s, si) => (
                                <button
                                    key={s.name}
                                    className={`${styles.star} ${s.label ? styles[s.label] : ""}`}
                                    style={{ left: `${s.x}%`, top: `${s.y}%`, "--t": rand(gi * 20 + si + 1) } as CSSProperties}
                                    aria-pressed={s === skill}
                                    onClick={() => { setSelected(s.name); goTo(gi); }}
                                    onFocus={() => setSelected(s.name)}
                                    onMouseEnter={() => { if (gi === active) setSelected(s.name); }}
                                >
                                    <span className={styles.dot} />
                                    <span className={styles.label}>{s.name}</span>
                                </button>
                            ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>

            <div className={styles.caption}>
                <button onClick={() => goTo(active - 1)} aria-label="Previous constellation">&lt;</button>
                <h2>{group.category}</h2>
                <button onClick={() => goTo(active + 1)} aria-label="Next constellation">&gt;</button>
            </div>

            <div className={styles.perk} aria-live="polite">
                {skill ? <>
                    <p><b>{skill.name}</b> {skill.desc}</p>
                    <p className={styles.projects}>
                        {skill.projects
                            ? skill.projects.map(p => <a key={p} href={`https://github.com/yyg27/${p}`} target="_blank" rel="noreferrer">{p}</a>)
                            : "not in a public repo"}
                    </p>
                </> : <>
                    <p>{group.items.length} stars</p>
                    <p className={styles.projects}>pick a star</p>
                </>}
            </div>

            <nav className={styles.tabs} aria-label="Constellations">
                {skillsData.map((g, i) => (
                    <button key={g.category} onClick={() => goTo(i)} aria-current={i === active ? "true" : undefined}>{g.category}</button>
                ))}
            </nav>
        </section>
    );
}
