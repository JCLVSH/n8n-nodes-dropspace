# n8n-nodes-dropspace

This is an n8n community node. It lets you use [dropspace](https://www.dropspace.dev) in your n8n workflows.

dropspace posts to several social platforms from one request. Give it a description or a link and it writes a version for each platform, or send your own text.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/n8n-community-license/) workflow automation platform.

[Installation](#installation)
[Operations](#operations)
[Credentials](#credentials)
[Compatibility](#compatibility)
[Usage](#usage)
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. The package name is `n8n-nodes-dropspace`.

## Operations

**Launch** (one post sent to one or more platforms)

- **Create**: make a launch for Facebook, Instagram, LinkedIn, Reddit, TikTok, X, or YouTube. dropspace writes the content from a description or a link, or posts the text you give it. Optional: attach media by URL, pick a persona, schedule it, post through dropspace's own accounts, publish at once, and wait for the post links.
- **Get**: one launch with its content and posting status.
- **Get Many**: your launches, optionally filtered by status.
- **Get Status**: the result and post link for each platform of a launch.
- **Publish**: queue a draft launch for publishing.

**Connection**

- **Get Many**: the social accounts connected to your dropspace account.

**Persona**

- **Get Many**: your personas, to find the ID of one to write with.

## Credentials

You need a dropspace account and an API key.

1. Sign up at [dropspace.dev](https://www.dropspace.dev). The free plan includes API access.
2. Connect the social accounts you want to post from, or plan to post through dropspace's own accounts.
3. Open Settings, then API keys, and create a key. It starts with `ds_live_`. Publishing needs the `write` and `send` scopes.
4. In n8n, create a **Dropspace API** credential and paste the key.

## Compatibility

This node needs n8n 2.46.1 or later. It is built and linted with `@n8n/node-cli`.

## Usage

- **Draft first, publish later.** Create leaves the launch as a draft unless you turn on **Publish Now** or set a **Scheduled Date**. Use **Publish** on the launch ID when you are ready.
- **Getting the post links.** Turn on **Publish Now** and **Wait for Result** to get the links in the Create output, or call **Get Status** later.
- **Credits.** Each launch uses one dropspace credit however many platforms it goes to. AI images and video clips cost more. See [pricing](https://www.dropspace.dev/pricing).
- **Reddit.** When you send your own text to Reddit, set **Reddit Title** under Additional Fields.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [dropspace API reference](https://www.dropspace.dev/docs)
- [dropspace OpenAPI spec](https://api.dropspace.dev/openapi.json)

## Development

```bash
npm ci
npm run lint
npm run build
npm test   # checks every URL and field the node sends against dropspace's live OpenAPI spec
```
