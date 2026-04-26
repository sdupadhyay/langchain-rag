import { z } from "zod";
import { tool } from "langchain";
import { retrieveRelevantChunks } from "../kb/05_retriever.js";
const DEFAULT_NAMESPACE = "default";

export const kbSearchTool = tool(
	async ({ question }) => {
		const { docs, confidence } = await retrieveRelevantChunks(
			question,
			DEFAULT_NAMESPACE,
			2,
		);
		const contexts = docs.map((doc) => {
			const source = doc?.metadata?.source || "unknown_source";

			const chunkId = doc?.metadata?.chunkId ?? doc?.metadata?._chunkIndex ?? 0;

			const preview =
				doc.pageContent.length > 400
					? doc.pageContent.slice(0, 400) + "..."
					: doc.pageContent;

			return {
				source,
				chunkId,
				preview,
			};
		});
		return {
			confidence,
			namespace: DEFAULT_NAMESPACE,
			contexts,
		};
	},
	{
		name: "kb_search",
		description: "Search the documentation KB for relevant answers",
		schema: z.object({
			question: z
				.string()
				.describe(
					`User's question or follow up that must be answered from docs`,
				),
		}),
	},
);
