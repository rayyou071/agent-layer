# ClearDesk AI API Documentation

The ClearDesk AI API is available to Growth and Enterprise customers.

Base URL:
https://api.cleardesk.ai/v1

Authentication:
All API requests require an API key passed in the Authorization header.

Available API actions:

## Classify Ticket
POST /tickets/classify
Description: Classifies a support ticket by category, urgency, and suggested routing team.

## Create Ticket Summary
POST /tickets/summarize
Description: Generates a short summary of a customer support conversation.

## Get Usage
GET /usage
Description: Returns monthly usage, including ticket classifications used and remaining quota.

## List Integrations
GET /integrations
Description: Returns enabled integrations for the workspace.

Rate limits:
Growth plan: 60 requests per minute.
Enterprise plan: Custom rate limits.