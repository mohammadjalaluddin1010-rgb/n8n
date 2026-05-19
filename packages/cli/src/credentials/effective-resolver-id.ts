import type { IWorkflowSettings } from 'n8n-workflow';

import type { DynamicCredentialsProxy } from './dynamic-credentials-proxy';

/**
 * Resolves the credential resolver id for a workflow, falling back to the
 * system resolver registered on the dynamic-credentials proxy when the
 * workflow has no explicit override.
 */
export function getEffectiveResolverId(
	settings: IWorkflowSettings | undefined,
	dynamicCredentialsProxy: DynamicCredentialsProxy,
): string | undefined {
	return settings?.credentialResolverId ?? dynamicCredentialsProxy.getSystemResolverId();
}
