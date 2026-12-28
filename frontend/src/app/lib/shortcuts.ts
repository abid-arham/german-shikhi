/** Lets a key press this button during a task: a digit or a Latin letter. The style sheet shows it on wide screens. */
export const withKey = <T extends HTMLButtonElement>(
	target: T,
	key: string,
) => {
	target.dataset.key = key;
	target.setAttribute("aria-keyshortcuts", key);
	return target;
};

/** Goes by the key's place, so it also works while a Bangla keyboard is on. */
export const keyOf = ({ code }: Pick<KeyboardEvent, "code">) =>
	/^(?:Digit|Numpad|Key)(\w)$/.exec(code)?.[1];

/** The button that Enter presses: the one at the end of the screen, unless there's a choice to make. */
const findNextButton = () => {
	const [first] = document.querySelectorAll<HTMLButtonElement>(
		"main .end button:enabled",
	);
	return first?.dataset.key ? undefined : first;
};

const findButton = (event: KeyboardEvent) => {
	if (event.key === "Enter") {
		return findNextButton();
	}
	const key = keyOf(event);
	return key
		? document.querySelector<HTMLButtonElement>(
				`main button[data-key="${key}"]:enabled`,
			)
		: undefined;
};

const onKeyDown = (event: KeyboardEvent) => {
	const { target, repeat, ctrlKey, metaKey, altKey } = event;
	const isTask = document.body.classList.contains("busy");
	if (!isTask || repeat || ctrlKey || metaKey || altKey) {
		return;
	}
	const element = target as HTMLElement;
	if (element.matches("input, textarea")) {
		return; // typing an answer
	}
	if (event.key === "Enter" && element.matches("button, a, summary")) {
		return; // presses what's in focus
	}
	const button = findButton(event);
	if (button) {
		event.preventDefault();
		button.click();
	}
};

export const startShortcuts = () =>
	document.addEventListener("keydown", onKeyDown);
