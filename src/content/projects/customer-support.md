---
order: 5
title: "Customer Support Agent"
field: "Applied AI"
meta: "AWS and Udacity course project"
stack: ["AgentCore","Python","Strands Agents","AWS Lambda"]
finding: "During a pricing outage, the agent quotes an estimate and leaves the customer’s points intact."
contribution: "I tested six support scenarios, including a pricing outage during point redemption."
summary: "I connected an Amazon Bedrock agent to a pricing tool. I wanted the customer to get a useful estimate even when the tool couldn’t redeem their points."
noteTitle: "Keeping the balance intact"
---

I moved the arithmetic into a Python tool that works in cents. When the pricing service went offline, the agent preserved the customer’s points and quoted an estimate using only the membership discount.

Each block of 500 points saves $5, up to half the order value. The Gold discount applies to the remaining amount.
