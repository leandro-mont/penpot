import assert from "node:assert/strict";
import test from "node:test";
import { buildFindAgentMentionsCode, mentionsAgent } from "./AgentMentions";

test("recognizes agent handles written as plain text", () => {
    assert.equal(mentionsAgent("@claude can you align these cards?"), true);
    assert.equal(mentionsAgent("Please check this, @AI"), true);
    assert.equal(mentionsAgent("(@mcp) rename the layers"), true);
    assert.equal(mentionsAgent("first line\n@Claude: second line"), true);
});

test("ignores text that only looks like a handle", () => {
    assert.equal(mentionsAgent("send it to me@claude.dev"), false);
    assert.equal(mentionsAgent("@claudette liked this"), false);
    assert.equal(mentionsAgent("claude without the at sign"), false);
    assert.equal(mentionsAgent("@claude-team is a person"), false);
});

test("builds plugin code that embeds the same pattern", () => {
    const code = buildFindAgentMentionsCode(false);
    assert.match(code, /showResolved: false/);
    assert.match(code, /findComments\(\)/);
    const source = JSON.parse(code.match(/new RegExp\(("(?:[^"\\]|\\.)*"), "i"\)/)![1]);
    assert.equal(new RegExp(source, "i").test("hi @claude"), true);
});
