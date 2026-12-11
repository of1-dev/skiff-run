/**
 * ATDD — ai-debug version fallback matches game.js VERSION.
 * When a caller omits ctx.VERSION, __skiff.version must not keep a stale literal.
 */
"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");

describe("ATDD: ai-debug version fallback", () => {
  it("uses the game.js VERSION string when ctx.VERSION is missing", () => {
    const game = fs.readFileSync(path.join(root, "game.js"), "utf8");
    const gameMatch = game.match(/const VERSION = ["']([^"']+)["']/);
    assert.ok(gameMatch, "game.js must declare const VERSION");
    const debug = fs.readFileSync(path.join(root, "js/ai-debug.js"), "utf8");
    const fallback = debug.match(/version:\s*ctx\.VERSION\s*\|\|\s*["']([^"']+)["']/);
    assert.ok(fallback, "ai-debug.js must fall back with ctx.VERSION || \"…\"");
    assert.equal(fallback[1], gameMatch[1]);
  });
});
