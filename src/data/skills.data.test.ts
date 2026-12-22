import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { skillsData } from "./skills.data.ts";

test("skill projects are featured on the projects page", () => {
    const page = readFileSync(new URL("../components/Projects/Projects.tsx", import.meta.url), "utf8");
    for (const s of skillsData.flatMap(g => g.items))
        for (const p of s.projects ?? []) assert.ok(page.includes(`name: "${p}"`), `${s.name}: ${p}`);
});
