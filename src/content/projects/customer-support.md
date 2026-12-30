---
order: 5
title: "Customer Support Agent"
field: "Applied AI"
meta: "AWS and Udacity course project"
stack: ["AgentCore","Python","Strands Agents","AWS Lambda"]
summary: "I connected support tools to an agent and tested six scenarios with sample orders in an AWS course lab. One scenario asked what a customer would pay after redeeming loyalty points."
noteTitle: "Keeping the balance intact"
---

I moved the arithmetic into a Python tool that works in cents. If the pricing service was unavailable, the agent kept the points intact and identified the price based on membership alone as an estimate.

The preview follows the same rules on a sample order. Each block of 500 points saves $5, up to half the order value. The Gold discount applies to the remaining amount.
