import type { StreamOptions } from "@earendil-works/pi-ai/compat";
import type { ExtensionContext } from "@earendil-works/pi-coding-agent";

export type ModelChoice = {
	model: NonNullable<ExtensionContext["model"]>;
	auth: { apiKey?: string; headers?: StreamOptions["headers"] };
};
