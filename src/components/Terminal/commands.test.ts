import { test } from "node:test";
import assert from "node:assert/strict";
import { routes, completions, commonPrefix, links, normalize } from "./commands.ts";
import { navigationItems } from "../../data/navigation.data.ts";

test("every page opens with /page, page, cd page and cd /page", () => {
    for (const { label, href } of navigationItems) {
        const page = label.toLowerCase();
        for (const cmd of [`/${page}`, page, `cd ${page}`, `cd /${page}`]) assert.equal(routes[cmd], href, cmd);
    }
    for (const cmd of ["/", "cd", "cd ~", "cd ..", "cd /"]) assert.equal(routes[cmd], "/", cmd);
});

test("tab completion", () => {
    const complete = (typed: string) => commonPrefix(completions.filter(c => c.startsWith(typed)));
    assert.equal(complete("/proj"), "/projects");
    assert.equal(complete("/theme drac"), "/theme dracula");
    assert.equal(complete("/theme sky"), "/theme skyrim"); // skyrim and skyrim-se share it
    assert.equal(commonPrefix(["abc"]), "abc");
});

test("link commands match the social links", () => {
    assert.deepEqual(Object.keys(links), ["github", "linkedin", "mail", "cv en", "cv tr"]);
});

test("the slash is optional in front of a command and ignored after it", () => {
    const same = { "/clear": "clear", " /Theme Nord ": "theme nord", "/cv en": "cv en", "cd projects/": "cd projects", "/projects/": "projects", "cd ~/": "cd ~", "/": "/", "cd /": "cd /", "cd /skills": "cd /skills" };
    for (const [typed, cmd] of Object.entries(same)) assert.equal(normalize(typed), cmd, typed);
});
