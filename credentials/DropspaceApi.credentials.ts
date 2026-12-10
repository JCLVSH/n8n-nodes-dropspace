import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';
import { userAgent } from '../nodes/Dropspace/shared';

export class DropspaceApi implements ICredentialType {
	name = 'dropspaceApi';

	displayName = 'Dropspace API';

	icon = {
		light: 'file:../nodes/Dropspace/dropspace.svg',
		dark: 'file:../nodes/Dropspace/dropspace.dark.svg',
	} as const;

	documentationUrl = 'https://github.com/JCLVSH/n8n-nodes-dropspace?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'ds_live_...',
			description: 'Create one at dropspace.dev under Settings, API keys',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.dropspace.dev',
			url: '/usage',
			headers: {
				'User-Agent': userAgent,
			},
		},
	};
}
