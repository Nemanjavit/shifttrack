import type { Config } from "jest";
import nextJest from "next/jest.js";

const withNext = nextJest({ dir: "./" });
const jestOpts: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};
export default withNext(jestOpts);
