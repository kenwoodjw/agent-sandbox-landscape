# Agent Sandbox Landscape

An interactive Agent Sandbox landscape for AI infrastructure and platform teams. English is the default interface language, with a built-in switch to Chinese.

- **Grid** quickly scans every commercial product and open-source project.
- **Card** compares project summaries, technical layers, and delivery models.

Filters and detail panels distinguish:

- full platforms, control planes, runtimes, and isolation substrates;
- local, self-hosted, BYOC, managed SaaS, and cloud-native delivery;
- vendor-maintained, commercially backed, community-governed, and governance-migrated open-source projects;
- open-source SDKs versus open-source platforms.

The dataset is current as of 2026-08-30. Every detail panel links to an official repository or primary source. The full research notes are available in [`public/agent-sandbox-landscape-2026-08.md`](public/agent-sandbox-landscape-2026-08.md).

**Live demo:** [agent-sandbox-landscape.vercel.app](https://agent-sandbox-landscape.vercel.app)

![Agent Sandbox Landscape Grid](qa-captures/desktop-final.png)

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

The visual concept is stored in [`design/agent-sandbox-landscape-concept.png`](design/agent-sandbox-landscape-concept.png). Desktop and mobile QA captures are stored in `qa-captures/`.
