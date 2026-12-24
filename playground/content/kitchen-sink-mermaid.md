---
title: Mermaid
description: Diagrams render lazily, follow the color mode and use the active theme tokens.
icon: lucide:workflow
---

Fenced code blocks with the `mermaid` language render as diagrams. The library loads only when a diagram scrolls into view, and the source shows while it loads.

## Flowchart

```mermaid
flowchart LR
  A[Markdown] --> B{Has mermaid?}
  B -- yes --> C[Load mermaid chunk]
  B -- no --> D[Plain code block]
  C --> E[Render SVG]
```

## Sequence diagram

```mermaid
sequenceDiagram
  participant Browser
  participant Server
  Browser->>Server: GET /page (cookie: theme)
  Server-->>Browser: HTML with data-theme
  Browser->>Browser: Hydrate, no flash
```

## Pie chart

```mermaid
pie title Time spent writing docs
  "Writing" : 45
  "Reviewing" : 25
  "Fixing links" : 20
  "Coffee" : 10
```
