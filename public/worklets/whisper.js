import { env, pipeline } from "/whisper-runtime/transformers.min.js";

env.allowLocalModels = false;
env.backends.onnx.wasm.numThreads = 1;
env.backends.onnx.wasm.wasmPaths = new URL("/whisper-runtime/", self.location.origin).href;

const language = new URL(self.location.href).searchParams.get("language") || "multi";
self.onmessage = async ({ data: { samples } }) => {
	try {
		const transcribe = await pipeline("automatic-speech-recognition", "Xenova/whisper-tiny", {
			device: "wasm", dtype: "q8",
		});
		const result = await transcribe(samples, {
			task: "transcribe", chunk_length_s: 30, stride_length_s: 5,
			...(language === "multi" ? {} : { language: language.split("-")[0] }),
		});
		self.postMessage({ text: result.text.trim() });
	} catch (error) {
		self.postMessage({ error: "Local Whisper: " + (error.message || "transcription failed") });
	}
};
