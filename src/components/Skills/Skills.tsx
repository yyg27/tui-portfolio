import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import styles from "./Skills.module.css";
import { skipIntro } from "../../utils/motion";
import { skillsData, type Skill, type SkillGroup } from "../../data/skills.data";

const total = skillsData.reduce((n, group) => n + group.items.length, 0);

// deterministic 0..1, so the sky looks the same on every visit
const rand = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5453) % 1;
const DUST = Array.from({ length: 90 }, (_, i) => ({ x: rand(i + 1) * 100, y: rand(i + 200) * 100, r: 1 + rand(i + 400) }));

// "AI & Robotics" opens at /skills#ai-robotics, so the browser's Back leads to the sky again
const hashOf = (g: SkillGroup) => `#${g.category.toLowerCase().replace(/[^a-z]+/g, "-")}`;
const treeInAddress = () => skillsData.findIndex(g => hashOf(g) === window.location.hash); // -1: the sky

const onHashChange = (update: () => void) => {
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
};

function Nebula() {
    return (
        <div className={styles.backdrop} aria-hidden="true">
            <div className={styles.nebula}>
                {DUST.map((d, i) => <i key={i} style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.r, height: d.r }} />)}
            </div>
        </div>
    );
}

// the drawing and the links of one constellation; the stars on top differ between the sky and a tree
function Canvas({ group, lit, children }: { group: SkillGroup; lit?: Skill; children?: ReactNode }) {
    return (
        <div className={`${styles.canvas} ${group.ratio ? styles.fixedRatio : ""}`} style={{ "--ratio": group.ratio } as CSSProperties}>
            {group.figure && <svg className={styles.figure} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={group.figure} /></svg>}
            <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {group.items.map(s => {
                    const parent = group.items.find(p => p.name === s.from);
                    return parent && <line key={s.name} className={lit && (s === lit || parent === lit) ? styles.litLine : ""} x1={parent.x} y1={parent.y} x2={s.x} y2={s.y} />;
                })}
            </svg>
            {children}
        </div>
    );
}

const starProps = (s: Skill, gi: number, si: number) => ({
    className: `${styles.star} ${s.label ? styles[s.label] : ""}`,
    style: { left: `${s.x}%`, top: `${s.y}%`, "--t": rand(gi * 20 + si + 1) } as CSSProperties,
});

function backToSky() {
    window.history.pushState({}, "", "/skills");
    window.dispatchEvent(new PopStateEvent("popstate"));
}

// every star twinkles on the page's clock, so it doesn't restart when the sky hands over to a tree
const syncTwinkle = (root: Element) => root.querySelectorAll(`.${styles.dot}`).forEach(dot =>
    dot.getAnimations().forEach(a => { a.startTime = 0; }));

const ZOOM_MS = 700;
const FADE = [{ opacity: 0 }, {}];

// the camera flies into constellation i until it covers the spot where its tree will stand, or back out of it
function zoom(sky: HTMLElement, i: number, back: boolean) {
    const tile = sky.children[i] as HTMLElement;
    if (back) tile.scrollIntoView({ block: "nearest", behavior: "instant" });
    const from = tile.querySelector(`.${styles.canvas}`)!.getBoundingClientRect();
    const to = sky.parentElement!.querySelector(`.${styles.target} .${styles.canvas}`)!.getBoundingClientRect();
    const box = sky.getBoundingClientRect();
    // two scales: on phones a drawing without a fixed ratio stands taller in its tree
    const kx = to.width / from.width;
    const ky = to.height / from.height;
    const k = Math.sqrt(kx * ky);
    const x = to.x - box.x - kx * (from.x - box.x);
    const scrolled = sky.closest("main")!.scrollTop + window.scrollY; // a tree opens scrolled to the top
    const y = to.y + scrolled - box.y - ky * (from.y - box.y);
    const view = sky.closest(`.${styles.view}`)!;
    const backdrop = view.querySelector(`.${styles.backdrop}`)!;
    const drop = view.getBoundingClientRect().y + scrolled - backdrop.getBoundingClientRect().y;

    const figure = tile.querySelector(`.${styles.figure}`);
    const run = (els: Iterable<Element>, far: Keyframe, near: Keyframe) => [...els].map(el => el.animate([far, near], {
        duration: skipIntro ? 0 : ZOOM_MS,
        easing: "ease-in-out",
        direction: back ? "reverse" : "normal",
        fill: back ? "none" : "forwards",
    }));
    return [
        ...run([sky], { transform: "none" }, { transform: `translate(${x}px, ${y}px) scale(${kx}, ${ky})` }),
        ...run([backdrop], { translate: "0 0" }, { translate: `0 ${drop}px` }),
        ...run([...sky.children].filter(el => el !== tile), { opacity: 1 }, { opacity: 0 }),
        ...run(tile.querySelectorAll("h2, p"), { opacity: 1 }, { opacity: 0 }),
        // stars, names and strokes end exactly as big as the tree draws them, so nothing jumps when it takes over
        ...run(tile.querySelectorAll(`.${styles.star}`), {}, { scale: `${1 / kx} ${1 / ky}` }),
        ...run(tile.querySelectorAll(`.${styles.dot}`), {}, { scale: 1 }),
        ...(figure ? run([figure], { strokeOpacity: getComputedStyle(figure).strokeOpacity }, { strokeOpacity: 0.4, strokeWidth: 1.5 / k }) : []), // already drawn when hovered
        ...run(tile.querySelectorAll("line"), { strokeWidth: 1.2 }, { strokeWidth: 1.2 / k }),
    ];
}

// the page opens on every constellation at once; picking one flies into its tree
export default function Skills() {
    const open = useSyncExternalStore(onHashChange, treeInAddress);
    const [active, setActive] = useState(open); // the tree on screen, or the last one that was
    const [inTree, setInTree] = useState(open >= 0);
    if (open < 0 && inTree) setInTree(false);

    // zoom() and Trees scroll to the right place themselves; on Back the browser would move the page mid-zoom
    useLayoutEffect(() => {
        window.history.scrollRestoration = "manual";
        return () => { window.history.scrollRestoration = "auto"; };
    }, []);

    return (
        <section className={styles.skillsContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Skills</h1>
                <p className={styles.subtitle}>
                    {open < 0
                        ? `${total} stars across ${skillsData.length} constellations`
                        : <button onClick={backToSky} title="Esc">&lt; all constellations</button>}
                </p>
            </header>
            {/* one backdrop behind both views, so its dust stays put during the zoom */}
            <div className={styles.view} style={{ "--active": open < 0 ? undefined : inTree ? active : open } as CSSProperties}>
                <Nebula />
                <div className={styles.content}>
                    {open >= 0 && inTree
                        ? <Trees active={active} setActive={setActive} />
                        : <Sky from={active} to={open} onArrive={() => { setActive(open); setInTree(true); }} />}
                </div>
            </div>
        </section>
    );
}

function Sky({ from, to, onArrive }: { from: number; to: number; onArrive: () => void }) {
    const sky = useRef<HTMLDivElement>(null);
    const target = skillsData[to < 0 ? from : to];
    const arrive = useEffectEvent(onArrive);
    const leftTree = useEffectEvent(() => from);

    useLayoutEffect(() => {
        syncTwinkle(sky.current!);
        const i = leftTree();
        const moves = i < 0 ? [] : zoom(sky.current!, i, true);
        return () => moves.forEach(m => m.cancel());
    }, []);

    useLayoutEffect(() => {
        if (to < 0) return;
        const moves = zoom(sky.current!, to, false);
        moves[0].onfinish = () => {
            // the tree opens scrolled to the top: a title that was out of view fades in
            const main = sky.current!.closest("main")!;
            [main.firstElementChild!, main.querySelector(`.${styles.header}`)!]
                .filter(el => el.getBoundingClientRect().bottom <= 0)
                .forEach(el => el.animate(FADE, 350));
            arrive();
        };
        return () => moves.forEach(m => m.cancel());
    }, [to]);

    return (
        <div className={styles.stage}>
            <div className={styles.meteorLayer} aria-hidden="true"><span className={styles.meteor} /></div>
            <div ref={sky} className={styles.overview}>
                {skillsData.map((g, gi) => (
                    <a key={g.category} href={hashOf(g)} className={styles.mini}>
                        <Canvas group={g}>
                            {g.items.map((s, si) => (
                                <span key={s.name} {...starProps(s, gi, si)}>
                                    <span className={styles.dot} />
                                    <span className={styles.label}>{s.name}</span>
                                </span>
                            ))}
                        </Canvas>
                        <h2>{g.category}</h2>
                        <p>{g.items.length} stars</p>
                    </a>
                ))}
            </div>
            {/* invisible: marks where the tree stands, for zoom() to aim at */}
            {target && <div className={`${styles.sky} ${styles.target}`} aria-hidden="true"><div className={`${styles.tree} ${styles.activeTree}`}><Canvas group={target} /></div></div>}
        </div>
    );
}

// one tree fills the screen and you turn to the next, like the skill screen in Skyrim
function Trees({ active, setActive }: { active: number; setActive: (i: number) => void }) {
    const stage = useRef<HTMLDivElement>(null);
    const sky = useRef<HTMLDivElement>(null);
    const [selected, setSelected] = useState("");

    const group = skillsData[active];
    const skill = group.items.find(s => s.name === selected);

    // the tree being scrolled to: a quick second press counts from here, not from the one still on screen
    const heading = useRef(active);
    const settled = useRef<ReturnType<typeof setTimeout>>(undefined);

    // the scroll position decides which tree is active, so swipes, keys and buttons all agree
    const treeWidth = () => (sky.current!.firstElementChild as HTMLElement).offsetWidth;
    const onScroll = () => {
        const i = Math.round(sky.current!.scrollLeft / treeWidth());
        if (skillsData[i]) setActive(i); // a resize or an overscroll can point past the trees for a moment
        clearTimeout(settled.current);
        settled.current = setTimeout(() => { if (skillsData[i]) heading.current = i; }, 150); // a swipe came to rest
    };
    const goTo = (i: number) => {
        clearTimeout(settled.current);
        heading.current = (i + skillsData.length) % skillsData.length;
        sky.current!.scrollTo({ left: heading.current * treeWidth() });
    };

    const firstTree = useEffectEvent(() => active);
    useLayoutEffect(() => {
        syncTwinkle(sky.current!);
        const first = firstTree();
        sky.current!.scrollTo({ left: first * treeWidth(), behavior: "instant" });
        // the sky may have been scrolled down: <main> scrolls on desktop, the window on phones
        sky.current!.closest("main")!.scrollTo(0, 0);
        window.scrollTo(0, 0);

        // the zoom ends on this tree; everything around it fades in
        const around = [
            ...[...sky.current!.children].filter((_, i) => i !== first),
            ...stage.current!.parentElement!.querySelectorAll(`.${styles.caption}, .${styles.perk}, .${styles.tabs}`),
        ];
        around.forEach(el => el.animate(FADE, { duration: skipIntro ? 0 : 350 }));
    }, []);

    // an address edited by hand
    useEffect(() => onHashChange(() => {
        const i = treeInAddress();
        if (i >= 0) sky.current?.scrollTo({ left: i * treeWidth() });
    }), []);

    // turning to another tree keeps the address right without adding steps to Back
    useEffect(() => window.history.replaceState({}, "", hashOf(skillsData[active])), [active]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Escape") return;
            if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return; // alt+left is the browser's Back
            if (e.target instanceof HTMLInputElement && e.target.value) return; // moving the terminal's caret
            e.preventDefault();
            if (e.key === "Escape") backToSky();
            else goTo(heading.current + (e.key === "ArrowRight" ? 1 : -1));
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }); // every render: the handler needs the current tree

    return (
        <>
            <div ref={stage} className={`${styles.stage} ${styles.fading}`}>
                <div ref={sky} className={styles.sky} onScroll={onScroll}>
                    {skillsData.map((g, gi) => (
                        <section key={g.category} aria-label={g.category} className={`${styles.tree} ${gi === active ? styles.activeTree : ""}`}>
                            <Canvas group={g} lit={gi === active ? skill : undefined}>
                                {g.items.map((s, si) => (
                                    <button
                                        key={s.name}
                                        {...starProps(s, gi, si)}
                                        aria-pressed={s === skill}
                                        tabIndex={gi === active ? undefined : -1} // Tab stays in the open tree
                                        onClick={() => { setSelected(s.name); goTo(gi); }}
                                        onFocus={() => setSelected(s.name)}
                                        onMouseEnter={() => { if (gi === active) setSelected(s.name); }}
                                    >
                                        <span className={styles.dot} />
                                        <span className={styles.label}>{s.name}</span>
                                    </button>
                                ))}
                            </Canvas>
                        </section>
                    ))}
                </div>
            </div>

            <div className={styles.caption}>
                <button onClick={() => goTo(heading.current - 1)} aria-label="Previous constellation">&lt;</button>
                <h2>{group.category}</h2>
                <button onClick={() => goTo(heading.current + 1)} aria-label="Next constellation">&gt;</button>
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
        </>
    );
}
