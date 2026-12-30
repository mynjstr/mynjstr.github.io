---
order: 4
title: "Chatbot Evaluation"
field: "AI evaluation"
meta: "AWS and Udacity course project"
stack: ["Nova Pro","Amazon Bedrock","AWS Lambda","Python"]
summary: "A support chatbot tried to file some bugs too early. Other times it asked customers to repeat steps they had already provided. I revised its instructions to distinguish those cases."
noteTitle: "Testing the decision"
---

I isolated the conversations and reviewed five saved prompts. The sample helped me check when the bot should ask a question, look up an answer or file a report. A larger test would need new phrasings and a baseline.

The interactive example replays the decision after the chatbot has identified a bug. Try deselecting a detail to see which question comes next. The draft stays in your browser.
