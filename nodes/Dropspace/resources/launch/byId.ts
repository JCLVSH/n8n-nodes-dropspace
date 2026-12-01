import type { INodeProperties } from 'n8n-workflow';

export const launchIdDescription: INodeProperties[] = [
	{
		displayName: 'Launch ID',
		name: 'launchId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				operation: ['get', 'getStatus', 'publish'],
				resource: ['launch'],
			},
		},
		description: 'The ID of the launch, as returned by Create or Get Many',
	},
];
