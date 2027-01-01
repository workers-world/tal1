import { bindings, defineConfig } from "cf/config";

export default defineConfig((ctx) => {
	if (ctx.isPreview) {
		return {
			worker: {
				name: "tal1",
				compatibilityDate: "2027-01-01",
				compatibilityFlags: [
					"new_module_registry",
				],
				entrypoint: "src/index.ts",
				workersDev: false,
				placement: {
					mode: "smart",
				},
				observability: {
					logs: {
						enabled: false,
					},
					traces: {
						enabled: false,
					},
					issues: {
						enabled: false,
					},
				},
				env: {
					SCH_INTAKE_TOKEN: bindings.secretsStoreSecret({
						storeId: "2985ba254ea047f0b85466ef7347fdd7",
						secretName: "SCH_INTAKE_TOKEN",
					}),
					SVC_SCH1: bindings.worker({
						worker: "sch1",
					}),
				},
			},
		};
	}
	return {
		worker: {
			name: "tal1",
			compatibilityDate: "2027-01-01",
			compatibilityFlags: [
				"new_module_registry",
			],
			entrypoint: "src/index.ts",
			workersDev: false,
			placement: {
				mode: "smart",
			},
			observability: {
				logs: {
					enabled: false,
				},
				traces: {
					enabled: false,
				},
				issues: {
					enabled: false,
				},
			},
			env: {
				AE_INVOCATION_SLO: bindings.analyticsEngineDataset({
					name: "invocation_slo",
				}),
				SCH_INTAKE_TOKEN: bindings.secretsStoreSecret({
					storeId: "2985ba254ea047f0b85466ef7347fdd7",
					secretName: "SCH_INTAKE_TOKEN",
				}),
				SVC_SCH1: bindings.worker({
					worker: "sch1",
				}),
			},
			},
	};
});
