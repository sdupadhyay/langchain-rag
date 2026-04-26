import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Document } from "@langchain/core/documents";

const DEFAULT_CHUNK_SIZE = 800;
const DEFAULT_CHUNK_OVERLAP_SIZE = 150;
const splitter = new RecursiveCharacterTextSplitter({
	chunkSize: DEFAULT_CHUNK_SIZE,
	chunkOverlap: DEFAULT_CHUNK_OVERLAP_SIZE,
});
export async function splitDocuments(docs) {
	if (!docs.length) return [];

	const chunks = await splitter.splitDocuments(docs);
	return chunks.map((chunk, index) => {
		const base = chunk?.metadata ?? {};

		return new Document({
			pageContent: chunk.pageContent.trim(),
			metadata: {
				...base,
				source: base?.source ?? "unknown_source",
				_chunkIndex: index,
			},
		});
	});
}
