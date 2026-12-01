export class DictationWorker {
	static all: DictationWorker[] = [];
	readonly language: string | null;
	terminated = false;
	samples?: Float32Array;
	onmessage?: (event: { data: { text: string } }) => void;
	private words: string[] = [];
	constructor(url: string) {
		this.language = new URL(url, "http://localhost").searchParams.get("language");
		DictationWorker.all.push(this);
	}
	postMessage({ samples }: { samples: Float32Array }) { this.samples = samples; }
	terminate() { this.terminated = true; }
	final(words: string) { this.words.push(words); }
	end() { this.onmessage?.({ data: { text: this.words.join(" ") } }); }
}

export class CaptureWorklet {
	port = { onmessage: (_event: { data: { rms: number; samples: Float32Array } }) => {} };
	connect() { this.port.onmessage({ data: { rms: 0.1, samples: new Float32Array(128) } }); }
	disconnect() {}
}
