import { z } from "zod";
import { Tool } from "../Tool";
import { TextResponse, ToolResponse } from "../ToolResponse";
import "reflect-metadata";
import { PenpotMcpServer } from "../PenpotMcpServer";
import { ExecuteCodePluginTask } from "../tasks/ExecuteCodePluginTask";
import { AGENT_HANDLES, buildFindAgentMentionsCode } from "../AgentMentions";

/**
 * Arguments class for FindAgentMentionsTool
 */
export class FindAgentMentionsArgs {
    static schema = {
        includeResolved: z
            .boolean()
            .default(false)
            .describe("Whether to include resolved comment threads (default: false)."),
        sessionId: Tool.SESSION_ID_SCHEMA,
    };

    includeResolved: boolean = false;

    sessionId?: string;
}

/**
 * Tool for finding the comment threads in which users address the agent
 */
export class FindAgentMentionsTool extends Tool<FindAgentMentionsArgs> {
    /**
     * Creates a new FindAgentMentions tool instance.
     *
     * @param mcpServer - The MCP server instance
     */
    constructor(mcpServer: PenpotMcpServer) {
        super(mcpServer, FindAgentMentionsArgs.schema);
    }

    public getToolName(): string {
        return "find_agent_mentions";
    }

    public getToolDescription(): string {
        const handles = AGENT_HANDLES.map((handle) => `@${handle}`).join(", ");
        return (
            `Finds the comment threads of the current file in which users address you, by writing ${handles} ` +
            "in a comment. Returns, for each thread, its page, number, position, board and all its comments. " +
            "Act on the request, then answer in the same thread with `thread.reply(text)`; find the thread " +
            "with `page.findCommentThreads()` and its `seqNumber`."
        );
    }

    protected async executeCore(args: FindAgentMentionsArgs): Promise<ToolResponse> {
        const task = new ExecuteCodePluginTask({ code: buildFindAgentMentionsCode(args.includeResolved) });
        const result = await this.mcpServer.pluginBridge.executePluginTask(task, args.sessionId);
        return TextResponse.fromData(result.data!.result);
    }
}
