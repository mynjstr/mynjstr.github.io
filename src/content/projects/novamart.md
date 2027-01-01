---
order: 3
title: "NovaMart"
field: "AI orchestration"
meta: "AWS and Udacity course project"
stack: ["Python","Amazon Bedrock","Strands Agents","DynamoDB"]
finding: "A 21-day return is outside Basic’s 14-day window but inside Plus’s 30-day window."
contribution: "I connected return, shipping and warranty checks, with manual review for missing details."
summary: "For a return request, one agent checks the order date and another checks the membership tier. I designed the workflow that combines their answers."
noteTitle: "When a policy is missing"
---

I made the returns, shipping and warranty lookups run concurrently and kept each result tied to its policy. The workflow uses a separate agent to draft the customer response.

A 21-day-old order falls outside the 14-day Basic return window and inside the 30-day Plus window. If the customer’s tier is missing, a person reviews the request.
