/** The try-out runs right on this computer (npm run dev:pay) or in Docker (docker compose up). Both can run at once. */
const config =
	process.env.IN_DOCKER === "true"
		? {
				in_docker: true,
				host: "0.0.0.0", // inside the container; docker-compose.yml lets only this computer in
				frontend_port: 8080,
				backend_port: 8081,
				bkash_port: 8082,
				bdapps_port: 8083,
				database_server: "postgresql://german:german@postgres:5432",
				database_name: "german_shikhi_docker",
			}
		: {
				in_docker: false,
				host: "localhost",
				frontend_port: 5173,
				backend_port: 5000,
				bkash_port: 5001,
				bdapps_port: 5002,
				database_server: "postgresql://german:german@localhost:5434",
				database_name: "german_shikhi_sandbox",
			};

export default config;
