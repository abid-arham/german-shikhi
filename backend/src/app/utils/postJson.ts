const TIMEOUT = 30000;

/** Sends JSON to bKash or bdapps and gives their answer. */
export const postJson = async <T>(
	url: string,
	payload: object,
	headers: Record<string, string> = {},
): Promise<T> => {
	const response = await fetch(url, {
		method: "POST",
		redirect: "error",
		signal: AbortSignal.timeout(TIMEOUT),
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
			...headers,
		},
		body: JSON.stringify(payload),
	});
	return (await response.json()) as T;
};
