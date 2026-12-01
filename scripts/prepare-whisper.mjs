import { copyFile, mkdir } from "node:fs/promises";

const target = "public/whisper-runtime";
await mkdir(target, { recursive: true });
for (const file of ["transformers.min.js", "ort-wasm-simd-threaded.jsep.mjs", "ort-wasm-simd-threaded.jsep.wasm"]) {
	await copyFile("node_modules/@huggingface/transformers/dist/" + file, target + "/" + file);
}
