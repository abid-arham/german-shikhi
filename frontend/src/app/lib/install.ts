let installPrompt: BeforeInstallPromptEvent | null = null;

export const listenForInstall = () => {
	addEventListener("beforeinstallprompt", (event) => {
		event.preventDefault();
		installPrompt = event;
	});
};

export const canInstall = () => installPrompt !== null;

export const askToInstall = async () => {
	await installPrompt?.prompt();
	installPrompt = null;
};
