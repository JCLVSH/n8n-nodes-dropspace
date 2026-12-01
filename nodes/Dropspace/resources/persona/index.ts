import type { INodeProperties } from 'n8n-workflow';
import { unwrapData } from '../../shared';
import { personaGetManyDescription } from './getAll';

export const personaDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['persona'],
			},
		},
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many personas',
				description: 'List your personas, to find the ID of one to write with',
				routing: {
					request: {
						method: 'GET',
						url: '/personas',
					},
					output: unwrapData,
				},
			},
		],
		default: 'getAll',
	},
	...personaGetManyDescription,
];
