import type { INodePropertyRouting } from 'n8n-workflow';
import { name, version } from '../../package.json';

/** Sent on every request, so dropspace can tell which calls come from this node and from which release. */
export const userAgent = `${name}/${version}`;

/** Every dropspace response wraps its payload as `{ success, data }`; a workflow wants the payload. */
export const unwrapData: INodePropertyRouting['output'] = {
	postReceive: [
		{
			type: 'rootProperty',
			properties: {
				property: 'data',
			},
		},
	],
};

/** The platforms dropspace posts to by itself. Values are the API's platform keys. */
export const platformOptions = [
	{ name: 'Facebook', value: 'facebook' },
	{ name: 'Instagram', value: 'instagram' },
	{ name: 'LinkedIn', value: 'linkedin' },
	{ name: 'Reddit', value: 'reddit' },
	{ name: 'TikTok', value: 'tiktok' },
	{ name: 'X (Twitter)', value: 'twitter' },
	{ name: 'YouTube', value: 'youtube' },
];
