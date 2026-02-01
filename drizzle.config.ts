import type { Config } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config();

export default {
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    driver: "pglite",
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
    verbose: true,
    dialect: "postgresql"
} satisfies Config;
