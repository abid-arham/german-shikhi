const TIMEOUT = 30000;

/** Sends JSON to bdapps and gives its answer. */
export const postJson = async <T>(url: string, payload: object): Promise<T> => {
	const response = await fetch(url, {
		method: "POST",
		redirect: "error",
		signal: AbortSignal.timeout(TIMEOUT),
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify(payload),
	});
	return (await response.json()) as T;
};
