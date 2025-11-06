# Re-run after environment reset to generate the markdown comparison again

comparison_md = """\
# 🔁 n8n vs bpmn-server: Workflow Automation Comparison

This guide compares two powerful tools for automating workflows: **n8n** and **bpmn-server**. Each serves different use cases and target audiences.

---

## 🚀 Overview

| Feature              | **n8n**                                              | **bpmn-server**                                      |
|----------------------|------------------------------------------------------|-------------------------------------------------------|
| Type                 | Low-code automation platform                         | BPMN 2.0-compliant workflow engine                    |
| Target Users         | Developers, Ops, No-code/low-code users              | Developers, architects, BPM specialists              |
| Model Format         | Visual node-based editor (proprietary)              | BPMN XML standard (`.bpmn`)                           |
| Open Source          | Yes (fair-code license)                              | Yes (MIT or permissive license)                       |
| Hosting              | Self-hosted or n8n Cloud                             | Self-hosted                                          |
| Language             | JavaScript/TypeScript                                | JavaScript/TypeScript (Node.js)                      |

---

## 🧩 Integration Capabilities

| Category             | **n8n**                                               | **bpmn-server**                                      |
|----------------------|-------------------------------------------------------|-------------------------------------------------------|
| Built-in Integrations| 300+ prebuilt nodes (HTTP, Slack, Notion, DBs)       | Integrate via custom scripts or service handlers      |
| Triggers             | Webhooks, Cron, WebSockets, Email, Queue, Schedulers | BPMN start events, message triggers, timers          |
| Logic & Conditions   | Built-in IF, Switch, Merge nodes                      | Gateways (`exclusive`, `parallel`, `event-based`)    |
| Custom Code          | Function nodes (JavaScript)                          | Script tasks, custom services                        |
| Human Tasks          | Basic form nodes or external forms                   | BPMN `userTask` with assignment, comments, status    |

---

## ⚙️ Development Workflow

| Aspect               | **n8n**                                               | **bpmn-server**                                      |
|----------------------|-------------------------------------------------------|-------------------------------------------------------|
| Editor               | Web UI with visual drag-and-drop                      | BPMN modeler (Camunda, bpmn.io) + code                |
| Process Storage      | JSON workflows                                        | BPMN XML files                                        |
| Testing              | Limited (via execution history)                       | Full programmatic test support (Mocha, Jest)          |
| Version Control      | Partial (manual JSON export)                         | Full Git-compatible via BPMN files and code           |

---

## 🧠 Advanced Capabilities

| Capability           | **n8n**                                               | **bpmn-server**                                      |
|----------------------|-------------------------------------------------------|-------------------------------------------------------|
| Subprocesses         | Limited via workflow call nodes                      | Full BPMN subprocess, callActivity support            |
| Error Handling       | Try/catch logic or workflow fallback                  | BPMN `error`, `escalation`, `boundary` events         |
| Dynamic Workflow     | Harder (need expressions and hacks)                  | Supported via data-driven gateways, expressions       |
| Role/Task Assignment | Manual via node logic                                 | Fully supported via `assignee`, `userService`, etc.  |

---

## 🔐 Hosting and Deployment

| Feature              | **n8n**                                               | **bpmn-server**                                      |
|----------------------|-------------------------------------------------------|-------------------------------------------------------|
| Docker Support       | Yes                                                   | Yes                                                  |
| Cloud Option         | Yes (n8n.io)                                          | No (self-host only)                                  |
| API Interface        | REST API + internal tooling                          | Full REST + event logging + audit trail              |
| Webhooks             | Built-in                                              | Built-in BPMN events or external triggers            |

---

## ✅ Use Cases

| Use Case                         | Best Tool          |
|----------------------------------|--------------------|
| Simple integrations (Slack → Email) | **n8n**          |
| ETL jobs between APIs/databases     | **n8n**          |
| Formal business approvals           | **bpmn-server**  |
| Escalation, SLA, rule-based logic  | **bpmn-server**  |
| Triggering services via HTTP        | Both             |
| End-user editable workflows         | **n8n**          |
| Long-running processes              | **bpmn-server**  |

---

## 🤔 When to Choose Which?

- Choose **n8n** if:
  - You want to build automation fast using a visual UI
  - You’re connecting APIs and services
  - You prefer minimal code
  - You need built-in integrations

- Choose **bpmn-server** if:
  - You need compliance with BPMN 2.0
  - You’re modeling human+system workflows
  - You want to simulate/test flows with precision
  - You care about structured execution paths, assignments, and escalation

---

## 🔄 Can They Work Together?

Yes — for example:
- Use **n8n** to collect form data and trigger a BPMN process via API
- Use **bpmn-server** for structured backend logic, approvals, or subprocesses
- Let **n8n** send status notifications once the BPMN process ends

