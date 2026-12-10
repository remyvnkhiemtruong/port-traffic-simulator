import { defineConfig, devices } from "@playwright/test";
const basePath = process.env.VITE_BASE_PATH || "/";
const baseURL = `http://127.0.0.1:4180${basePath.endsWith("/") ? basePath : `${basePath}/`}`;
export default defineConfig({
  testDir: "./e2e",
  timeout: 90000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: [
            "--enable-webgl",
            "--use-gl=angle",
            "--use-angle=swiftshader",
            "--enable-unsafe-swiftshader",
          ],
        },
      },
    },
  ],
  webServer: {
    command: "npm run test:serve",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 90000,
  },
});
