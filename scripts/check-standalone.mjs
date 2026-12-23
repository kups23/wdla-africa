import { existsSync, readdirSync, unlinkSync, realpathSync } from "node:fs";
import path from "node:path";

// Next may copy loaded env files separately from traced dependencies.
// Deploy secrets through the host's runtime environment.
const output = path.join(realpathSync("."), ".next", "standalone");
if (realpathSync(output) !== output) throw Error("Unexpected standalone output path");
for (const file of readdirSync(output)) {
  if (file === ".env" || file.startsWith(".env.")) unlinkSync(path.join(output, file));
}
if (existsSync(path.join(output, ".wdla-local"))) {
  throw Error("Standalone output contains local preview data. Do not deploy.");
}
