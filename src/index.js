import "dotenv/config";
import express from "express";
import { kbRouter } from "./routes/kb.js";
import { agentRouter } from "./routes/agent.js";
const app = express();
app.use(express.json({ limit: "10mb" }));

app.use("/kb", kbRouter);
app.use("/agent", agentRouter);
app.listen(5000, () => {
	console.log(`Server is running on port: 5000`);
});
