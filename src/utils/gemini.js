import "dotenv/config";
import {
	ChatGoogleGenerativeAI,
	GoogleGenerativeAIEmbeddings,
} from "@langchain/google-genai";

export const chatModel = new ChatGoogleGenerativeAI({
	model: "gemini-2.5-pro",
	//model: "gemini-1.0-pro",
	temperature: 0.2,
	apiKey: process.env.GOOGLE_API_KEY ?? process.env.gemini,
});
export const embedding = new GoogleGenerativeAIEmbeddings({
	model: "gemini-embedding-001",
	apiKey: process.env.GOOGLE_API_KEY ?? process.env.gemini,
});
