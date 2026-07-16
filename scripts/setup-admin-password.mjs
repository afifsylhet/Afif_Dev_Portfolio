import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error('Usage: npm run setup-admin-password -- "YourPassword"');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);

console.log("\n=== Admin password hash ===\n");
console.log(hash);
console.log("\n--- Local .env / .env.local ---");
console.log("Escape every $ as \\$ (Next.js expands $ in .env files):");
console.log(`ADMIN_PASSWORD_HASH=${hash.replace(/\$/g, "\\$")}`);
console.log("\n--- Vercel dashboard (Production) ---");
console.log("Paste the hash as-is (do NOT escape $):");
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log("\nAlso set ADMIN_EMAIL and NEXTAUTH_SECRET, then redeploy.\n");
