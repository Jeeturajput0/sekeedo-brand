import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const envPath = ".env.local";
const templatePath = ".env.example";
let contents = existsSync(envPath)
  ? readFileSync(envPath, "utf8")
  : readFileSync(templatePath, "utf8");

for (const key of ["JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"]) {
  const current = contents.match(new RegExp(`^${key}=(.*)$`, "m"))?.[1]?.trim();
  if (!current || current.startsWith("replace-with-") || current.length < 32) {
    const secret = randomBytes(48).toString("base64url");
    const line = `${key}=${secret}`;
    contents =
      current === undefined
        ? `${contents.trimEnd()}\n${line}\n`
        : contents.replace(new RegExp(`^${key}=.*$`, "m"), line);
  }
}

writeFileSync(envPath, contents, { mode: 0o600 });
console.log(`${envPath} is ready. Add your MongoDB URI and admin credentials before seeding.`);
