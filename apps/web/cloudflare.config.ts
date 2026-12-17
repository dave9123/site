import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "nhy-site-fe",
		compatibilityDate: "2026-09-15",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			logs: {
				enabled: true,
				invocationLogs: true,
			},
		},
		domains: [
			"hackyouth.id",
		],
		env: {
			API: bindings.worker({
				worker: "nhy-site-be",
			}),
			ASSETS: bindings.assets(),
			IMAGES: bindings.images(),
		},
	},
});
