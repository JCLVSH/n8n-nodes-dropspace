import type { INodeProperties } from 'n8n-workflow';

const showOnlyForLaunchGetMany = {
	operation: ['getAll'],
	resource: ['launch'],
};

export const launchGetManyDescription: INodeProperties[] = [
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		displayOptions: {
			show: showOnlyForLaunchGetMany,
		},
		typeOptions: {
			minValue: 1,
			maxValue: 100,
		},
		default: 50,
		routing: {
			send: {
				type: 'query',
				property: 'page_size',
			},
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'options',
		displayOptions: {
			show: showOnlyForLaunchGetMany,
		},
		options: [
			{ name: 'Any', value: '' },
			{ name: 'Completed', value: 'completed' },
			{ name: 'Draft', value: 'draft' },
			{ name: 'Failed', value: 'failed' },
			{ name: 'Partial', value: 'partial' },
			{ name: 'Paused', value: 'paused' },
			{ name: 'Running', value: 'running' },
			{ name: 'Scheduled', value: 'scheduled' },
		],
		default: '',
		routing: {
			send: {
				type: 'query',
				property: 'status',
				value: '={{ $value || undefined }}',
			},
		},
		description: 'Return only launches in this status',
	},
];
