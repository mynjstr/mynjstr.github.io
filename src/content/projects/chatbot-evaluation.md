---
order: 4
title: "Chatbot Evaluation"
field: "AI evaluation"
meta: "AWS and Udacity course project"
stack: ["Nova Pro","Amazon Bedrock","AWS Lambda","Python"]
finding: "The bot asks for missing reproduction steps and device details before writing a bug report."
contribution: "I tested five prompts to check when the bot should ask a follow-up or draft a report."
summary: "A support chatbot tried to file some bugs too early. Other times it asked customers to repeat steps they had already provided. I revised its instructions to distinguish those cases."
noteTitle: "Testing the decision"
---

I tested five saved prompts in separate conversations to keep details from carrying over. The sample helped me check when the bot should ask a question, look up an answer or file a report. A larger test would need new phrasings and a baseline.

I required a symptom, the action that triggered it and the customer’s device or browser before the bot could draft a report.
