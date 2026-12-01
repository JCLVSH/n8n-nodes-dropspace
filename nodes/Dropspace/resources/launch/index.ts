import type { INodeProperties } from 'n8n-workflow';
import { unwrapData } from '../../shared';
import { launchIdDescription } from './byId';
import { launchCreateDescription } from './create';
import { launchGetManyDescription } from './getAll';

export const launchDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['launch'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a launch',
				description: 'Create a post for one or more platforms, written by dropspace or by you',
				routing: {
					request: {
						method: 'POST',
						url: '/launches',
					},
					output: unwrapData,
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a launch',
				description: 'Get one launch with its content and posting status',
				routing: {
					request: {
						method: 'GET',
						url: '=/launches/{{ toPathSegment($parameter.launchId) }}',
					},
					output: unwrapData,
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many launches',
				description: 'List your launches, newest first',
				routing: {
					request: {
						method: 'GET',
						url: '/launches',
					},
					output: unwrapData,
				},
			},
			{
				name: 'Get Status',
				value: 'getStatus',
				action: 'Get the posting status of a launch',
				description: 'Get the result and post link for each platform of a launch',
				routing: {
					request: {
						method: 'GET',
						url: '=/launches/{{ toPathSegment($parameter.launchId) }}/status',
					},
					output: unwrapData,
				},
			},
			{
				name: 'Publish',
				value: 'publish',
				action: 'Publish a launch',
				description: 'Queue a draft launch for publishing',
				routing: {
					request: {
						method: 'POST',
						url: '=/launches/{{ toPathSegment($parameter.launchId) }}/publish',
					},
					output: unwrapData,
				},
			},
		],
		default: 'create',
	},
	...launchIdDescription,
	...launchCreateDescription,
	...launchGetManyDescription,
];
