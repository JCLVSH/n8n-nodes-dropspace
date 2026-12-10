// Checks the built node against dropspace's published API contract:
// every URL the node calls exists with that method, and every body or query field it sends is one the API accepts.
// Run after `npm run build`.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const { Dropspace } = require('../dist/nodes/Dropspace/Dropspace.node.js');
const { DropspaceApi } = require('../dist/credentials/DropspaceApi.credentials.js');

const spec = await (
	await fetch('https://api.dropspace.dev/openapi.json', { signal: AbortSignal.timeout(30_000) })
).json();
const { properties } = new Dropspace().description;

const resolve = (schema) => {
	while (schema && schema.$ref) schema = spec.components.schemas[schema.$ref.split('/').pop()];
	return schema;
};

/** '=/launches/{{ toPathSegment($parameter.launchId) }}/status' -> '/launches/{id}/status' */
const specPath = (url) => url.replace(/^=/, '').replace(/\{\{[^}]*\}\}/g, '{id}');

const operations = properties
	.filter((property) => property.name === 'operation')
	.flatMap((property) =>
		property.options.map((option) => ({
			resource: property.displayOptions.show.resource[0],
			operation: option.value,
			request: option.routing.request,
		})),
	);

/** Every property that sends a value, with the resource and operation it shows for. */
const sends = [];
const collect = (property, show) => {
	const visibleFor = property.displayOptions?.show ?? show;
	if (property.routing?.send?.property) sends.push({ ...property.routing.send, show: visibleFor });
	for (const child of property.type === 'collection' ? property.options : [])
		collect(child, visibleFor);
};
for (const property of properties) collect(property, undefined);

test('the node exposes operations', () => {
	assert.ok(operations.length >= 7);
});

for (const { resource, operation, request } of operations) {
	test(`${resource}.${operation} calls an operation the API has`, () => {
		const path = spec.paths[specPath(request.url)];
		assert.ok(path, `no path ${specPath(request.url)}`);
		assert.ok(
			path[request.method.toLowerCase()],
			`no ${request.method} on ${specPath(request.url)}`,
		);
	});
}

test('every field the node sends is one the API accepts', () => {
	assert.ok(sends.length >= 12);
	for (const send of sends) {
		const { request } = operations.find(
			(candidate) =>
				send.show.resource.includes(candidate.resource) &&
				send.show.operation.includes(candidate.operation),
		);
		const operation = spec.paths[specPath(request.url)][request.method.toLowerCase()];
		if (send.type === 'body') {
			const body = resolve(operation.requestBody.content['application/json'].schema);
			assert.ok(
				send.property in body.properties,
				`body field ${send.property} is not in ${request.url}`,
			);
		} else {
			const names = operation.parameters.map((parameter) => parameter.name);
			assert.ok(
				names.includes(send.property),
				`query field ${send.property} is not on ${request.url}`,
			);
		}
	}
});

test('the credential test calls an operation the API has, on the API host', () => {
	const { request } = new DropspaceApi().test;
	assert.equal(request.baseURL, spec.servers[0].url);
	assert.ok(spec.paths[request.url]?.get);
});

test('every request names this package and its version in User-Agent', () => {
	const { name, version } = require('../package.json');
	const expected = `${name}/${version}`;
	assert.match(expected, /^n8n-nodes-dropspace\/\d+\.\d+\.\d+$/);
	assert.equal(new Dropspace().description.requestDefaults.headers['User-Agent'], expected);
	assert.equal(new DropspaceApi().test.request.headers['User-Agent'], expected);
});
