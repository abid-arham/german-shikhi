import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import type { Application } from "express";
import config from "./config";

/** Starts a server that only this computer can reach. Port 0 picks a free one. */
export const listen = (app: Application, port = 0) =>
	new Promise<{ server: Server; url: string }>((resolve, reject) => {
		const server = app.listen(port, config.host, (error) => {
			if (error) {
				reject(error);
				return;
			}
			const address = server.address() as AddressInfo;
			resolve({ server, url: `http://localhost:${address.port}` });
		});
	});
