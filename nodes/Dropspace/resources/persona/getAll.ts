import type { INodeProperties } from 'n8n-workflow';

const showOnlyForPersonaGetMany = {
	operation: ['getAll'],
	resource: ['persona'],
};

export const personaGetManyDescription: INodeProperties[] = [
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		displayOptions: {
			show: showOnlyForPersonaGetMany,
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
