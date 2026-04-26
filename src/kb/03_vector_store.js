// import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
// import { Collection as MongoCollection } from "mongodb";
// import { getDb } from "../utils/mongo.js";
// import { embedding } from "../utils/gemini.js";
// const KB_COLLECTION_NAME = "langchain_RAG_kb_chunks";
// const KB_INDEX_NAME = "langchain_RAG_kb_vector_index";
// let collectionPromise = null;
// let vectorStorePromise = null;
// export async function getKbCollection() {
// 	if (!collectionPromise) {
// 		collectionPromise = (async () => {
// 			const db = await getDb();
// 			return db.collection(KB_COLLECTION_NAME);
// 		})();
// 	}

// 	return collectionPromise;
// }
// export async function getVectorStore() {
// 	if (!vectorStorePromise) {
// 		vectorStorePromise = (async () => {
// 			const collection = await getKbCollection();
// 			// Replace with goole embedding
// 			const vectorStore = new MongoDBAtlasVectorSearch(embedding, {
// 				collection: collection,
// 				indexName: KB_INDEX_NAME,
// 				textKey: "text",
// 				embeddingKey: "embedding",
// 			});

// 			return vectorStore;
// 		})();
// 	}

// 	return vectorStorePromise;
// }
import { PineconeStore } from "@langchain/pinecone";
import { embedding } from "../utils/gemini.js";
import { getPineconeIndex } from "../utils/pinecone.js";

export async function getVectorStore(namespace = "default") {
	// if (!vectorStorePromises.has(namespace)) {
	// 	const promise = PineconeStore.fromExistingIndex(embedding, {
	// 		pineconeIndex: getPineconeIndex(),
	// 		namespace,
	// 	});
	// 	vectorStorePromises.set(namespace, promise);
	// }
	// return vectorStorePromises.get(namespace);
	const vectorStore = await PineconeStore.fromExistingIndex(embedding, {
		pineconeIndex: getPineconeIndex(),
		// Maximum number of batch requests to allow at once. Each batch is 1000 vectors.
		maxConcurrency: 5,
		// You can pass a namespace here too
		namespace,
	});
	return vectorStore;
}
