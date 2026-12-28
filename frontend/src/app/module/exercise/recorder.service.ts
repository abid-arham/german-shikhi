/** Records the learner's voice. The recording never leaves the phone. */

const LONGEST = 15000;

interface IRecording {
	stop: () => void;
	/** Stops at once, without a result. */
	cancel: () => void;
}

/** Asks for the microphone and starts recording. `onDone` gets the finished recording. Throws if there's no microphone. */
const startRecording = async (
	onDone: (recording: Blob) => void,
): Promise<IRecording> => {
	const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
	const recorder = new MediaRecorder(stream);
	const chunks: Blob[] = [];
	let isCancelled = false;

	const release = () => {
		for (const track of stream.getTracks()) {
			track.stop();
		}
	};
	const stop = () => {
		if (recorder.state === "recording") {
			recorder.stop();
		}
	};

	recorder.ondataavailable = (event) => chunks.push(event.data);
	recorder.onstop = () => {
		release();
		if (!isCancelled) {
			onDone(new Blob(chunks, { type: recorder.mimeType }));
		}
	};
	recorder.start();
	setTimeout(stop, LONGEST);

	return {
		stop,
		cancel: () => {
			isCancelled = true;
			stop();
			release();
		},
	};
};

export const RecorderService = { startRecording };
export type { IRecording };
