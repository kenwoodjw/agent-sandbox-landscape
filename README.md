# Agent Sandbox Landscape

An evidence-backed Agent Sandbox landscape for AI infrastructure and platform teams. English is the default interface language, with a built-in switch to Chinese.

- **Map** groups projects by architecture role. Switch to *Governance* to see who directs each project. Each project appears once per view. The isolation technologies below the map are separate from the project count.
- **Explore a group** by clicking its heading to see full project names and owners. Select *Show full map* to restore the overview. On small screens, *Show names* adds labels to the logos.
- **GitHub** icons open the linked repository in a new tab. Some projects link to an SDK or upstream component. Select the logo or name for project details and other sources.
- **Search** in English or Chinese. Combine keywords with filters for role, location, features, governance, or open-source components.
- **Cards and list** offer alternate ways to browse. Open a project in any view to inspect its capabilities and sources.
- **Compare** puts two to four projects side by side. Add projects from their details, cards, or list rows. Choose *Differences only* to hide matching rows. The page URL keeps your grouping, filters, and selected projects.
- **Appearance** offers light, dark, and system modes. Choose Cobalt, Terracotta, Iris, Berry, or Graphite. The URL includes your chosen accent color so you can share the same view.

The September 2026 model avoids treating products as a single, mutually exclusive “layer.” Each entry now records:

- one primary role: Agent-facing platform, lifecycle orchestrator, execution runtime, data-plane image, or integrated vendor execution environment;
- multiple implemented capabilities, including APIs, SDKs, lifecycle control, runtime agents, commands, files, ports, network policy, and snapshots;
- multiple delivery models: local/embedded, customer-operated self-hosted, BYOC, and vendor-hosted;
- governance separately from commercial relationships and project origin;
- open-source surfaces separately for SDKs, protocols, control planes, runtimes, images, deployment stacks, and full platforms;
- a verification date, evidence type, and confidence level.

Firecracker, Kata Containers, gVisor, bubblewrap, and Apple Seatbelt are kept in an isolation-substrate reference section rather than ranked alongside Agent-facing providers.

Project marks are local snapshots of official GitHub organization avatars or official documentation favicons. They are used only for identification; all trademarks remain with their respective owners. Initials remain as an automatic fallback if an asset cannot load.

The September baseline was verified through 2026-09-01. Each detail panel shows its own verification date and links to an official repository or primary source. The [methodology and coverage notes](public/agent-sandbox-landscape-2026-09.md) document the baseline and the five projects added on 2026-11-28. The [August research](public/agent-sandbox-landscape-2026-08.md) records the initial landscape.

**Live demo:** [agent-sandbox-landscape.vercel.app](https://agent-sandbox-landscape.vercel.app)

![Agent Sandbox Landscape in Explore view](qa-captures/explore-home.png)

## Release tracking and measurements

[Benchmarks](https://agent-sandbox-landscape.vercel.app/?view=benchmarks) · [Version tracker](https://agent-sandbox-landscape.vercel.app/?view=versions) · [Reproduction guide](public/benchmarks/methods.md)

Two independent batches on one Apple Silicon Mac cover Anthropic SRT 0.0.83 and 0.0.84 and nono 0.83.0 and 0.84.0. Each batch includes 20 fresh processes per version. Inspect the [160 observations](public/benchmarks/history.json) for startup latency, execution time, CPU time and peak RSS. The [Deep Agents probe](benchmarks/DEEP_AGENTS.md) exercises file writes, reads and command execution using scripted model calls. Untested projects remain visible in the tracker.

The [daily version check](.github/workflows/track-versions.yml) runs at 02:17 UTC and can also be started manually. It refreshes the [release history](public/benchmarks/versions.json) when versions or source availability change. SDKs and upstream components have separate labels. The workflow only reads release metadata. Review and pin new releases before running the benchmark harness.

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

## Research caveats

- Repository ownership is not treated as proof of legal ownership.
- A CLA, maintainer employer, trademark, and technical decision authority are recorded as different claims.
- An open-source SDK or worker does not make a hosted control plane or full platform open source.
- Vendor isolation, performance, and scale claims are not treated as independent security verification.
