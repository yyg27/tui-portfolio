import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { darkThemes } from "./themes.data.ts";

test("every random theme in index.html is a real dark theme", () => {
    const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
    const list = JSON.parse(html.match(/var randomThemes = window.randomThemes = (\[.*?\]);/)![1]) as string[];
    assert.ok(list.length > 0);
    for (const t of list) assert.ok(darkThemes.includes(t), t);
});
