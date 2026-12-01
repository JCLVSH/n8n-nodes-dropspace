import type { INodeProperties } from 'n8n-workflow';
import { unwrapData } from '../../shared';
import { connectionGetManyDescription } from './getAll';

export const connectionDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['connection'],
			},
		},
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many connections',
				description: 'List the social accounts connected to dropspace',
				routing: {
					request: {
						method: 'GET',
						url: '/connections',
					},
					output: unwrapData,
				},
			},
		],
		default: 'getAll',
	},
	...connectionGetManyDescription,
];
