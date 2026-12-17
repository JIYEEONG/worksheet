import { defineConfig } from "@playwright/test";

const baseURL = process.env.TEST_URL || "http://127.0.0.1:4173/";
export default defineConfig({
  use: {
    baseURL,
    locale: "ko-KR",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
  },
  projects: [390, 1440].map((width) => ({
    name: "chromium-" + width,
    use: { viewport: { width, height: 900 } },
  })),
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock",
        url: baseURL,
      },
});
