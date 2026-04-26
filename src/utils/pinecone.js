import "dotenv/config";
import { Pinecone } from "@pinecone-database/pinecone";

let pineconeClient;
let pineconeIndex;

export function getPineconeClient() {
	if (pineconeClient) return pineconeClient;
	const apiKey = process.env.PINECONE_API_KEY ?? process.env.pincone;
	if (!apiKey) {
		throw new Error(
			"Missing Pinecone API key. Set PINECONE_API_KEY (or pincone for backward compatibility).",
		);
	}
	pineconeClient = new Pinecone({
		apiKey,
	});
	return pineconeClient;
}

export function getPineconeIndex() {
	if (pineconeIndex) return pineconeIndex;
	const indexName = process.env.PINECONE_INDEX_NAME;

	pineconeIndex = getPineconeClient().index(indexName);
	return pineconeIndex;
}
