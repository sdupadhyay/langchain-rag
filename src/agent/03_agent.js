import { createAgent } from "langchain";
import { kbSearchTool } from "./02_tools.js";
import { chatModel } from "../utils/gemini.js";
export const ProductAgent = createAgent({
	model: chatModel,
	tools: [kbSearchTool],
	systemPrompt: `You are a knowledge base assistant.
For each question:
- Call kb_search to retrieve relevant information.
- Use only that information to answer.
- If the answer is not found, say "I don't know based on the knowledge base."
- Keep answers concise and factual.`,
});

function extractMessageText(content) {
	if (typeof content === "string") return content;
	if (!Array.isArray(content)) return "";

	return content
		.map((part) => {
			if (typeof part === "string") return part;
			if (part && typeof part === "object" && "text" in part) {
				return part.text ?? "";
			}
			return "";
		})
		.join("")
		.trim();
}

export async function runProductAgent(messages) {
	const result = await ProductAgent.invoke({ messages });
	const allMessages = result?.messages ?? [];
	const finalAssistantMessage = [...allMessages]
		.reverse()
		.find((msg) => msg?.role === "assistant" || msg?.getType?.() === "ai");
	const answer = extractMessageText(finalAssistantMessage?.content);

	return {
		answer,
	};
}
