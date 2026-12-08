import { test } from "node:test";
import assert from "node:assert/strict";
import { randomThemes, darkThemes } from "./themes.data.ts";

test("every random theme is a real dark theme", () => {
    for (const t of randomThemes) assert.ok(darkThemes.includes(t), t);
});
