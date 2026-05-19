import { mock } from 'jest-mock-extended';
import type { IWorkflowSettings } from 'n8n-workflow';

import type { DynamicCredentialsProxy } from '../dynamic-credentials-proxy';
import { getEffectiveResolverId } from '../effective-resolver-id';

describe('getEffectiveResolverId', () => {
	it('returns the workflow override when set, ignoring the system resolver', () => {
		const proxy = mock<DynamicCredentialsProxy>();
		proxy.getSystemResolverId.mockReturnValue('system-id');

		const settings: IWorkflowSettings = { credentialResolverId: 'override-id' };

		expect(getEffectiveResolverId(settings, proxy)).toBe('override-id');
		expect(proxy.getSystemResolverId).not.toHaveBeenCalled();
	});

	it('falls back to the system resolver id when no override is set', () => {
		const proxy = mock<DynamicCredentialsProxy>();
		proxy.getSystemResolverId.mockReturnValue('system-id');

		expect(getEffectiveResolverId({}, proxy)).toBe('system-id');
	});

	it('returns undefined when neither the workflow nor the proxy provides an id', () => {
		const proxy = mock<DynamicCredentialsProxy>();
		proxy.getSystemResolverId.mockReturnValue(undefined);

		expect(getEffectiveResolverId(undefined, proxy)).toBeUndefined();
	});

	it('handles undefined settings without throwing', () => {
		const proxy = mock<DynamicCredentialsProxy>();
		proxy.getSystemResolverId.mockReturnValue('system-id');

		expect(getEffectiveResolverId(undefined, proxy)).toBe('system-id');
	});
});
