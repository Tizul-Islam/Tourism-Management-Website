import { defineConfig } from "tsup";

export default defineConfig({
 entry: ["src/server.ts"],
 format: ["esm", "cjs"], // Keep this as ESM
 target: "esnext",
 outDir: "dist",
 clean: true,
 bundle: true,
 splitting: false,
 sourcemap: true,  // Removed banner to fix import.meta Vercel error
});
