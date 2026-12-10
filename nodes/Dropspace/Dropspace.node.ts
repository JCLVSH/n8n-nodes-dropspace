import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { connectionDescription } from './resources/connection';
import { launchDescription } from './resources/launch';
import { personaDescription } from './resources/persona';
import { userAgent } from './shared';

export class Dropspace implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Dropspace',
		name: 'dropspace',
		icon: { light: 'file:dropspace.svg', dark: 'file:dropspace.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Create, publish, and track social media posts across platforms with dropspace',
		defaults: {
			name: 'Dropspace',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'dropspaceApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.dropspace.dev',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				'User-Agent': userAgent,
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Connection',
						value: 'connection',
						description: 'A social account connected to dropspace',
					},
					{
						name: 'Launch',
						value: 'launch',
						description: 'One post sent to one or more platforms',
					},
					{
						name: 'Persona',
						value: 'persona',
						description: 'A writing voice dropspace uses when it writes a post',
					},
				],
				default: 'launch',
			},
			...connectionDescription,
			...launchDescription,
			...personaDescription,
		],
	};
}
