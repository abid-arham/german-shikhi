/** A lesson, game or test that runs over the current page. */
export type TSession = symbol;

let active: TSession | null = null;
let stopRunning: (() => void) | null = null;

export const openSession = (): TSession => {
	active = Symbol("session");
	return active;
};

export const closeSession = () => {
	active = null;
};

export const isSessionOpen = (session?: TSession) =>
	session ? active === session : active !== null;

/** Runs what the current screen left to be stopped: a clock, the microphone. */
export const cleanUp = () => {
	const stop = stopRunning;
	stopRunning = null;
	stop?.();
};

/** Says what must be stopped when the learner leaves this screen. */
export const onLeave = (stop: () => void) => {
	stopRunning = stop;
};
