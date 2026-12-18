/**
 * ATDD — js/webmcp.js VERSION matches game.js.
 * The in-page bridge must not keep a stale literal.
 */
"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");

describe("ATDD: webmcp version", () => {
  it("uses the same VERSION string as game.js", () => {
    const game = fs.readFileSync(path.join(root, "game.js"), "utf8");
    const gameMatch = game.match(/const VERSION = ["']([^"']+)["']/);
    assert.ok(gameMatch, "game.js must declare const VERSION");
    const webmcp = fs.readFileSync(path.join(root, "js/webmcp.js"), "utf8");
    const bridge = webmcp.match(/const VERSION = ["']([^"']+)["']/);
    assert.ok(bridge, "js/webmcp.js must declare const VERSION");
    assert.equal(bridge[1], gameMatch[1]);
  });
});
