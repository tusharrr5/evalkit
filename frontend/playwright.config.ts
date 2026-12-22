import { defineConfig } from "@playwright/test";
export default defineConfig({
	use: {
		baseURL: process.env.BASE_URL || "http://127.0.0.1:5173",
		launchOptions: { executablePath: process.env.CHROMIUM_PATH },
		viewport: { width: 1440, height: 960 },
	},
	expect: { timeout: 20000 },
	timeout: 60000,
});
