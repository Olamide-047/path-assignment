import fs from "node:fs"
import path from "node:path";
import { fileURLToPath } from "url";

function autoPath() {
const __filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

const users = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../data/users.json"), "utf-8")
);

}

export default autoPath