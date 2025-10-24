import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],   // 👈 main entry file of your backend
  outDir: "dist",            // output folder
  target: "node18",          // compile target
  format: ["cjs"],           // commonjs (for Node.js)
  sourcemap: true,           // helpful for debugging
  clean: true,               // clear dist before each build
  dts: true,                 // generate .d.ts type files
  minify: false              // keep readable output
});
