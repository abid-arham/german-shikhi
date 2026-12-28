import config from "../config";

interface IApiResponse<T> {
	success: boolean;
	statusCode: number;
	message: string;
	data: T;
	/** Set on a refusal: a short code that the app explains in Bangla. */
	code?: string;
}

export class ApiError extends Error {
	constructor(readonly code: string) {
		super(code);
		this.name = "ApiError";
	}
}

const TIMEOUT = 65000; // the backend itself waits up to 30 seconds for bKash, twice

/** Sends a request to the backend and gives the `data` of its answer. A refusal is thrown as an ApiError. */
export const postToApi = async <T>(
	path: string,
	payload: object,
): Promise<T> => {
	let response: Response;
	try {
		response = await fetch(`${config.api_url}/api/v1${path}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
			signal: AbortSignal.timeout(TIMEOUT),
		});
	} catch {
		throw new ApiError("offline");
	}

	const answer = (await response
		.json()
		.catch(() => null)) as IApiResponse<T> | null;
	if (!response.ok || !answer?.success) {
		throw new ApiError(answer?.code ?? "server");
	}
	return answer.data;
};
