import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { skillsData } from "./skills.data.ts";

test("every skill leads back to a root of its own tree", () => {
    const names = skillsData.flatMap(g => g.items.map(s => s.name));
    assert.equal(new Set(names).size, names.length, "duplicate skill");
    for (const { items } of skillsData) {
        for (const s of items) {
            const seen = new Set<string>();
            for (let at = s; at.from; ) {
                assert.ok(!seen.has(at.name), `${s.name} loops`);
                seen.add(at.name);
                const parent = items.find(p => p.name === at.from);
                assert.ok(parent, `${at.name} grows from a missing ${at.from}`);
                at = parent;
            }
        }
    }
});

test("skill projects are featured on the projects page", () => {
    const page = readFileSync(new URL("../components/Projects/Projects.tsx", import.meta.url), "utf8");
    for (const s of skillsData.flatMap(g => g.items))
        for (const p of s.projects ?? []) assert.ok(page.includes(`name: "${p}"`), `${s.name}: ${p}`);
});
