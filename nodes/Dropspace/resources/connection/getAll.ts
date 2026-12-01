import type { INodeProperties } from 'n8n-workflow';

const showOnlyForConnectionGetMany = {
	operation: ['getAll'],
	resource: ['connection'],
};

export const connectionGetManyDescription: INodeProperties[] = [
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		displayOptions: {
			show: showOnlyForConnectionGetMany,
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
];
