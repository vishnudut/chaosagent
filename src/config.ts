// src/config.ts
import dotenv from "dotenv";

dotenv.config();

export const config = {
	anthropicApiKey: process.env.ANTHROPIC_API_KEY!,
	openaiApiKey: process.env.OPENAI_API_KEY!,
	daytonaApiKey: process.env.DAYTONA_API_KEY!,
};

// Validate required env vars
const requiredEnvVars = [
	"ANTHROPIC_API_KEY",
	"OPENAI_API_KEY",
	"DAYTONA_API_KEY",
];
const missing = requiredEnvVars.filter((key) => !process.env[key]);

if (missing.length > 0) {
	console.error(
		"❌ Missing required environment variables:",
		missing.join(", "),
	);
	console.error("Please copy .env.example to .env and fill in your API keys");
	process.exit(1);
}

console.log("✅ Environment variables loaded");
