class PcmCaptureProcessor extends AudioWorkletProcessor {
	process(inputs) {
		const channel = inputs[0]?.[0];
		if (channel?.length) {
			const samples = channel.slice();
			const energy = samples.reduce((sum, sample) => sum + sample * sample, 0);
			this.port.postMessage({ samples, rms: Math.sqrt(energy / samples.length) }, [samples.buffer]);
		}
		return true;
	}
}
registerProcessor("pcm-capture", PcmCaptureProcessor);
