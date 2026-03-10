import { generateTestCases } from "./tools/generateTestCases";
import { generatePageObject } from "./tools/generatePageObject";
import { generateTests } from "./tools/generatePlaywrightTests";

import simpleGit from "simple-git";

const git = simpleGit();

async function run() {

 const file = "requirements/registration.md";

 const testCases = await generateTestCases(file);

 await generatePageObject(testCases);

 await generateTests(testCases);

 await git.add(".");
 await git.commit("AI generated automation");

 console.log("Automation generated successfully");
}

run();