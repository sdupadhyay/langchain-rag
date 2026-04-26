import { Document } from "@langchain/core/documents";
import { getVectorStore } from "./03_vector_store.js";
export async function ingestDocuments(namespace, chunks) {
	if (!namespace) {
		throw new Error("Namespace is needed");
	}

	if (!chunks.length) {
		return {
			ok: false,
			namespace,
			totalChunks: 0,
			sources: [],
		};
	}

	const vectorStore = await getVectorStore(namespace);
	console.log("Vector Store initialized");
	// stable metadata for every document

	let currentId = 0;

	const docsWithMeta = chunks
		.filter(
			(chunk) => chunk?.pageContent && chunk.pageContent.trim().length > 0,
		)
		.map((chunk) => {
			const source = chunk?.metadata?.source || "unknown_source";

			const doc = new Document({
				pageContent: chunk.pageContent,
				metadata: {
					namespace,
					source,
					chunkId: currentId++,
				},
			});

			return doc;
		});

	if (docsWithMeta.length === 0) {
		console.log("No documents to ingest after filtering");
		return {
			ok: false,
			namespace,
			totalChunks: 0,
			sources: [],
		};
	}

	console.log(
		`Ingesting ${docsWithMeta.length} documents into namespace "${namespace}"`,
	);

	try {
		// Generate explicit IDs for the documents
		const ids = docsWithMeta.map((_, i) => `doc_${Date.now()}_${i}`);
		console.log("Generated IDs:", ids);

		const texts = docsWithMeta.map((doc) => doc.pageContent);
		const vectors = await vectorStore.embeddings.embedDocuments(texts);
		console.log("Embeddings generated:", vectors.length);
		if (!vectors.length) {
			throw new Error(
				"No embeddings were generated. Check GOOGLE_API_KEY/gemini env configuration.",
			);
		}
		if (vectors.length !== docsWithMeta.length) {
			throw new Error(
				`Embedding count mismatch: got ${vectors.length}, expected ${docsWithMeta.length}.`,
			);
		}

		await vectorStore.addVectors(vectors, docsWithMeta, { ids, namespace });
		console.log("Successfully added documents to Pinecone");
	} catch (error) {
		console.error("Error in vectorStore.addDocuments:", error);
		// Log more details about the error if available
		if (error.response) {
			console.error("Error response data:", error.response.data);
		}
		throw error;
	}

	const sources = Array.from(
		new Set(docsWithMeta.map((d) => d.metadata.source)),
	);

	return {
		ok: true,
		namespace,
		totalChunks: docsWithMeta.length,
		sources,
	};
}
