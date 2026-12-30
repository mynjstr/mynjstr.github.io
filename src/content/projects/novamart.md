---
order: 3
title: "NovaMart"
field: "AI orchestration"
meta: "AWS and Udacity course project"
stack: ["Python","Amazon Bedrock","Strands Agents","DynamoDB"]
summary: "A return request can depend on both an order date and a customer’s membership tier. I built a workflow that sends those questions to separate agents before drafting a reply."
noteTitle: "When a policy is missing"
---

I made the returns, shipping and warranty lookups run concurrently and kept each result tied to its policy. The workflow uses a separate agent to draft the customer response.

In the local example, the same 21-day-old order falls outside the Basic return window and inside the Plus window. If the customer’s tier is missing, a person reviews the request.
