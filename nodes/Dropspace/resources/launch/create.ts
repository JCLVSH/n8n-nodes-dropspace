import type { INodeProperties } from 'n8n-workflow';
import { platformOptions } from '../../shared';

const showOnlyForLaunchCreate = {
	operation: ['create'],
	resource: ['launch'],
};

export const launchCreateDescription: INodeProperties[] = [
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: showOnlyForLaunchCreate,
		},
		description: 'A name for the launch. It is the YouTube title and the default Reddit title.',
		routing: {
			send: {
				type: 'body',
				property: 'title',
			},
		},
	},
	{
		displayName: 'Platforms',
		name: 'platforms',
		type: 'multiOptions',
		required: true,
		options: platformOptions,
		default: [],
		displayOptions: {
			show: showOnlyForLaunchCreate,
		},
		description:
			'Where to post. Each one posts from your connected account unless it is also picked under Post From Dropspace Accounts.',
		routing: {
			send: {
				type: 'body',
				property: 'platforms',
			},
		},
	},
	{
		displayName: 'Content',
		name: 'contentSource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Dropspace Writes It',
				value: 'generate',
				description: 'Dropspace writes a version for each platform from a description or a link',
			},
			{
				name: 'Use My Text',
				value: 'custom',
				description: 'Post the same text you provide to every platform',
			},
		],
		default: 'generate',
		displayOptions: {
			show: showOnlyForLaunchCreate,
		},
	},
	{
		displayName: 'Description',
		name: 'productDescription',
		type: 'string',
		typeOptions: { rows: 4 },
		default: '',
		displayOptions: {
			show: {
				...showOnlyForLaunchCreate,
				contentSource: ['generate'],
			},
		},
		description: 'What the post is about. Leave empty if you give a Link instead.',
		routing: {
			send: {
				type: 'body',
				property: 'product_description',
				value: '={{ $value || undefined }}',
			},
		},
	},
	{
		displayName: 'Link',
		name: 'productUrl',
		type: 'string',
		default: '',
		placeholder: 'https://example.com',
		displayOptions: {
			show: {
				...showOnlyForLaunchCreate,
				contentSource: ['generate'],
			},
		},
		description:
			'A page for dropspace to read and write from. Leave empty if you give a Description instead.',
		routing: {
			send: {
				type: 'body',
				property: 'product_url',
				value: '={{ $value || undefined }}',
			},
		},
	},
	{
		displayName: 'Text',
		name: 'customContent',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		displayOptions: {
			show: {
				...showOnlyForLaunchCreate,
				contentSource: ['custom'],
			},
		},
		description: 'The post text. It must fit the shortest limit among the platforms you picked.',
		routing: {
			send: {
				type: 'body',
				property: 'custom_content',
			},
		},
	},
	{
		displayName: 'Publish Now',
		name: 'publish',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: showOnlyForLaunchCreate,
		},
		description:
			'Whether to publish as soon as the launch is created. Off leaves it as a draft, or scheduled if you set a Scheduled Date.',
		routing: {
			send: {
				type: 'body',
				property: 'publish',
				value: '={{ $value || undefined }}',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: showOnlyForLaunchCreate,
		},
		options: [
			{
				displayName: 'Media URLs',
				name: 'mediaUrls',
				type: 'string',
				default: '',
				placeholder: 'https://example.com/a.jpg, https://example.com/b.jpg',
				description: 'Comma-separated links to images or videos to attach, up to 10',
				routing: {
					send: {
						type: 'body',
						property: 'media',
						value:
							'={{ $value.split(",").map((url) => url.trim()).filter((url) => url).map((url) => ({ source: "url", url })) }}',
					},
				},
			},
			{
				displayName: 'Persona ID',
				name: 'personaId',
				type: 'string',
				default: '',
				description:
					'The persona whose voice dropspace writes in. Find IDs with Persona, Get Many.',
				routing: {
					send: {
						type: 'body',
						property: 'persona_id',
					},
				},
			},
			{
				displayName: 'Post From Dropspace Accounts',
				name: 'dropspacePlatforms',
				type: 'multiOptions',
				options: platformOptions.filter((platform) => platform.value !== 'reddit'),
				default: [],
				description: "Platforms to post through dropspace's own accounts instead of yours",
				routing: {
					send: {
						type: 'body',
						property: 'dropspace_platforms',
					},
				},
			},
			{
				displayName: 'Reddit Title',
				name: 'redditTitle',
				type: 'string',
				default: '',
				description: 'The title of the Reddit post when you use your own text',
				routing: {
					send: {
						type: 'body',
						property: 'custom_content_reddit_title',
					},
				},
			},
			{
				displayName: 'Scheduled Date',
				name: 'scheduledDate',
				type: 'dateTime',
				default: '',
				description: 'When to publish, at least 15 minutes from now. Leave Publish Now off.',
				routing: {
					send: {
						type: 'body',
						property: 'scheduled_date',
					},
				},
			},
			{
				displayName: 'Track Links',
				name: 'trackLinks',
				type: 'boolean',
				default: false,
				description:
					'Whether to swap the Link in the post for a tracked dropspace link that counts clicks',
				routing: {
					send: {
						type: 'body',
						property: 'track_links',
					},
				},
			},
			{
				displayName: 'Wait for Result',
				name: 'wait',
				type: 'boolean',
				default: false,
				description:
					'Whether to wait until publishing finishes and return the post links. Needs Publish Now.',
				routing: {
					send: {
						type: 'body',
						property: 'wait',
					},
				},
			},
		],
	},
];
