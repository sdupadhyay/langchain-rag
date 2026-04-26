import { Router } from "express";
import multer from "multer";
import { loadFileAsDocuments } from "../kb/01_loading.js";
import { splitDocuments } from "../kb/02_splitter.js";
import { ingestDocuments } from "../kb/04_ingest.js";
export const kbRouter = Router();
const upload = multer({
	dest: "uploads/",
	limits: {
		fieldSize: 10 * 1021 * 1024, // 10MB
	},
});
kbRouter.post("/upload", upload.single("file"), async (req, res) => {
	try {
		const namespace = "default";
		if (!req.file) {
			return res.status(400).json({
				ok: false,
				message: "No file uploaded.Please upload a file before proceeding!",
			});
		}
		const { path, mimetype, originalname } = req.file;
		const rawDocs = await loadFileAsDocuments({
			filePath: path,
			mimeType: mimetype,
			originalName: originalname,
		});
		console.log("RAW DOCS", rawDocs);
		if (!rawDocs.length) {
			return res.status(400).json({
				ok: false,
				message: "Upsupported or empty file",
			});
		}
		const chunks = await splitDocuments(rawDocs);
		if (!chunks.length) {
			return res.status(400).json({
				ok: false,
				message:
					"File loaded but produced no usable chunks after splitting is done",
			});
		}
		console.log("Chunks", chunks);
		const summary = await ingestDocuments(namespace, chunks);
		console.log("Summary", summary);
		return res.status(200).json({
			ok: summary.ok,
			namespace: summary.namespace,
			totalChunks: summary.totalChunks,
			sources: summary.sources,
		});
	} catch (error) {
		console.log("Error", error);
		res.status(500).json({
			message: "Something went wrong while uploading the file",
			ok: false,
		});
	}
});
