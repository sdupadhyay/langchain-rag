import { Router } from "express";
import { runProductAgent } from "../agent/03_agent.js";
export const agentRouter = Router();
agentRouter.post("/chat", async (req, res) => {
	try {
		const { message } = req.body;
		if (!message || !message.trim()) {
			return res.status(400).json({
				ok: false,
				message: "Message is required",
			});
		}
		const usermsg = {
			role: "user",
			content: message.trim(),
		};
		const { answer } = await runProductAgent([usermsg]);
		console.log("Final Answer from route", answer);
		return res.json({
			ok: true,
			answer,
		});
	} catch (error) {
		console.log(error);
		return res.status(500).json({
			ok: false,
			message: "Some error occured",
		});
	}
});
