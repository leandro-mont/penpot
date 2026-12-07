/**
 * Handles that address the AI agent in Penpot comments.
 *
 * Penpot has no agent account to pick from the mention list yet, so users
 * write one of these handles as plain text. Recognizing them also covers the
 * comments written before a proper mention exists.
 */
export const AGENT_HANDLES = ["claude", "ai", "mcp"] as const;

/**
 * Builds the regular expression source matching any agent handle as a whole
 * word preceded by `@` (e.g. `@claude`, `@AI`), but not inside an e-mail
 * address or a longer word (e.g. `me@claude.dev` or `@claudette`).
 */
export function agentMentionPatternSource(): string {
    return `(^|[^\\w.@])@(${AGENT_HANDLES.join("|")})(?![\\w-])`;
}

/**
 * Tells whether a comment text addresses the agent.
 *
 * @param content - the comment text
 */
export function mentionsAgent(content: string): boolean {
    return new RegExp(agentMentionPatternSource(), "i").test(content);
}

/**
 * Builds the plugin code that collects, across all pages of the current file,
 * the comment threads with at least one comment addressing the agent.
 *
 * @param includeResolved - whether resolved threads are included
 */
export function buildFindAgentMentionsCode(includeResolved: boolean): string {
    return `
const pattern = new RegExp(${JSON.stringify(agentMentionPatternSource())}, "i");
const result = [];
for (const page of penpot.currentFile.pages) {
    const threads = await page.findCommentThreads({ onlyYours: false, showResolved: ${includeResolved} });
    for (const thread of threads) {
        const comments = await thread.findComments();
        if (comments.some((comment) => pattern.test(comment.content))) {
            result.push({
                pageId: page.id,
                pageName: page.name,
                seqNumber: thread.seqNumber,
                resolved: thread.resolved,
                position: thread.position,
                boardId: thread.board?.id,
                comments: comments.map((comment) => ({
                    author: comment.user?.name,
                    date: comment.date,
                    content: comment.content,
                })),
            });
        }
    }
}
return result;`;
}
