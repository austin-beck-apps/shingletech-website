// Creates (or resets the password of) an admin panel login.
// Usage: npm run admin:create -- --email nic@shingletech.com --name "Nic Nappier" --role owner
// The password is prompted for; pass --password only for automated setups.
import { createInterface } from "node:readline/promises";
import { parseArgs } from "node:util";
import bcrypt from "bcryptjs";
import postgres from "postgres";

const { values } = parseArgs({
  options: {
    email: { type: "string" },
    name: { type: "string" },
    role: { type: "string", default: "owner" },
    password: { type: "string" },
  },
});

const email = values.email?.trim().toLowerCase();
const name = values.name?.trim();
const role = values.role === "staff" ? "staff" : "owner";

if (!email || !name) {
  console.error('Usage: npm run admin:create -- --email you@example.com --name "Your Name" [--role owner|staff]');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set (add it to .env.local or the environment).");
  process.exit(1);
}

let password = values.password;
if (!password) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  password = await rl.question("Password (min 10 characters): ");
  rl.close();
}
if (!password || password.length < 10) {
  console.error("Password must be at least 10 characters.");
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });
try {
  const hash = await bcrypt.hash(password, 12);
  const [user] = await sql`
    INSERT INTO admin_users (email, name, password_hash, role)
    VALUES (${email}, ${name}, ${hash}, ${role})
    ON CONFLICT (email) DO UPDATE
      SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash, role = EXCLUDED.role,
          session_version = admin_users.session_version + 1
    RETURNING id, (xmax = 0) AS inserted`;
  console.log(`${user.inserted ? "Created" : "Updated"} ${role} login for ${email}.`);
} finally {
  await sql.end();
}
