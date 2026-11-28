# Agent Sandbox Landscape — September 2026 methodology update

**Baseline verification date** is 2026-09-01.

**Evidence priority:** official governance files, official repositories and licenses, official product documentation, then vendor announcements.

This update incorporates an independent ChatGPT Pro review of the public landscape and repository. The review was used as a research checklist, not as a substitute for primary evidence. Entries continue to link to the official source used for their current classification.

## What changed

### 1. Primary role is separate from implemented capabilities

The old four-layer model forced cross-layer products into one bucket and combined Runtime with SDK. The new model gives every entry one navigation role:

- Agent-facing platform
- Lifecycle orchestrator / control plane
- Execution runtime
- Data-plane image / workspace appliance
- Integrated vendor execution environment

Capabilities are recorded independently and may include API, SDK, lifecycle, scheduling, runtime agent, commands, files, ports, network policy, snapshots, workspace images, and observability.

### 2. Governance is not ownership, and unknown is not community

Governance now uses five explicit states:

- vendor-controlled
- commercial-team governed
- project-maintainer governed
- foundation or SIG governed
- unknown / unverified

Project origin, current steward, formal governance, legal ownership, and commercial operator are separate claims. A GitHub organization, CLA, or contributor employer does not prove legal ownership or technical control.

### 3. Delivery is multi-select

Entries can now expose more than one of:

- local or embedded
- customer-operated self-hosted
- vendor-managed BYOC
- vendor-hosted

Cloud ecosystems such as AWS, Azure, GCP, Vercel, Cloudflare, and Alibaba Cloud are recorded separately instead of using “cloud-native” as a delivery model.

### 4. Open source is recorded by surface

The landscape distinguishes open-source SDKs, protocols, control planes, runtimes, data-plane images, deployment stacks, and full platforms. Self-hosted availability does not by itself imply open source.

### 5. Isolation substrates moved to a reference section

Firecracker, Kata Containers, gVisor, bubblewrap, and Apple Seatbelt provide isolation boundaries or process policy. They do not directly provide an Agent-facing lifecycle, command/file API, scheduling, or fleet control plane, so they are no longer ranked as providers.

## High-confidence corrections

- BoxLite now records local, customer-operated, and hosted delivery rather than “local runtime only.”
- microsandbox records its open runtime and Cloud private beta separately; BYOC remains an evaluation item.
- Kubernetes Agent Sandbox remains an orchestrator but now includes its current SDK, command, file, MCP, and routing capabilities.
- E2B infra, Sandbox0, Runtm, and OpenShell are marked as cross-layer stacks rather than single-purpose control planes or runtimes.
- Agent-Sandbox is classified as a self-hosted platform; its governance remains unverified.
- AIO Sandbox is classified as a data-plane image, not a security boundary.
- E2B, Daytona, and Runloop include verified BYOC delivery.
- CodeSandbox origin and current Together AI ownership/operator relationship are separated from the MIT SDK.
- Cloud Run Sandboxes, AgentCore Code Interpreter, Azure Dynamic Sessions, GKE integration, and OpenAI hosted containers are grouped as integrated vendor execution environments.

## September coverage additions

- Azure Container Apps Sandboxes
- LangSmith Sandboxes
- Deno Sandbox
- Northflank Sandboxes
- Beam Sandboxes and the Beta9 open-source engine as separate records
- AWS Lambda MicroVMs
- Gemini Enterprise Sandbox
- Koyeb Sandboxes
- Namespace Devboxes
- Superserve

## November 28, 2026 coverage additions

- **Tencent Cloud Agent Sandbox (AGS)** is a managed platform with E2B-compatible interfaces and code, browser, desktop, and GPU sandbox types. Tencent Cloud began commercial billing in July 2026. [Product overview](https://cloud.tencent.com/document/product/1814/123811) · [Billing and desktop FAQ](https://cloud.tencent.com/document/faq/1814/123828) · [GPU sandbox guide](https://cloud.tencent.com/document/product/1814/141050)
- **Volcengine veFaaS Cloud Sandbox** is a managed platform with API-driven lifecycle management and optional envd integration for E2B compatibility. The service had sandbox instance APIs by June 2026. [Service overview](https://docs.volcengine.com/docs/vefaas/overview-of-cloud-sandbox?lang=zh) · [API release history](https://docs.volcengine.com/docs/vefaas/api-release-notes?lang=zh) · [E2B compatibility](https://docs.volcengine.com/docs/vefaas/e2b-compatibility-instructions?lang=zh)
- **Volcengine VCI Agent Sandbox** is a VKE and VCI integration of the upstream Kubernetes Agent Sandbox project. VCI uses Kata Containers for VM-level isolation, and the integration offers warm pools, snapshots, and optional E2B-compatible access. [Integration overview](https://docs.volcengine.com/docs/vke/vci-agent-sandbox-feature-introduction?lang=zh) · [Lifecycle and isolation](https://docs.volcengine.com/docs/vke/vci-agent-sandbox-lifecycle-management?lang=zh)
- **OpenKruise Agents** is an Apache-2.0 lifecycle orchestrator under the CNCF OpenKruise project. It supports self-hosting on Kubernetes and exposes Kubernetes and E2B-compatible interfaces. [Architecture](https://openkruise.io/kruiseagents/architecture) · [Repository and license](https://github.com/openkruise/agents) · [CNCF project update](https://www.cncf.io/blog/2026/11/03/openkruise-agents-v0-6-0-leaping-ahead-in-agent-sandbox-security-and-automation/)
- **nono** is an Apache-2.0 local execution runtime maintained by nolabs and community contributors. It applies process restrictions using Landlock on Linux and Seatbelt on macOS. [OS sandbox design](https://nono.sh/os-sandbox) · [Repository and license](https://github.com/nolabs-ai/nono) · [nolabs project page](https://nolabs.ai/)

## Remaining verification work

- Legal ownership and trademark relationships for OpenSandbox, Agent Substrate, Agent-Sandbox, Scitix, and AIO Sandbox.
- Exact open-source boundaries of LangSmith self-hosted, Superserve, and other mixed delivery offerings.
- Current availability stage, regions, quotas, and SLA for fast-moving Preview or boarding products.
- Independent validation of isolation strength, egress controls, snapshot hygiene, credential boundaries, and performance claims.

The landscape is a navigation and research tool, not an independent security certification or procurement decision by itself.
