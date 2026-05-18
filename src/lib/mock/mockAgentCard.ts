import { AgentCard } from "@/types/agent-card";

export const mockAgentCard: AgentCard = {
  company: {
    name: "ClearDesk AI",
    description:
      "ClearDesk AI is a B2B SaaS product for customer support teams that automates ticket classification, routing, summarization, and support workflows.",
    website: "https://cleardesk.ai",
    industry: "Customer Support SaaS",
    regionsServed: [],
    evidence: [
      {
        document: "pricing.md",
        quote: "ClearDesk AI offers three plans for customer support teams.",
        confidence: "high",
      },
    ],
  },

  products: [
    {
      name: "ClearDesk AI",
      description:
        "An AI support automation platform that classifies support tickets, summarizes conversations, tracks usage, and integrates with support tools.",
      features: [
        "Automated ticket classification",
        "Ticket summarization",
        "Usage tracking",
        "Support tool integrations",
        "SSO and audit logs on Enterprise",
        "Custom ticket classification models on Enterprise",
      ],
      limitations: [
        "Starter plan has no API access",
        "Starter plan has email support only",
        "Starter data retention is limited to 30 days",
        "HIPAA compliance is not supported",
      ],
      evidence: [
        {
          document: "api_docs.md",
          quote:
            "Classifies a support ticket by category, urgency, and suggested routing team.",
          confidence: "high",
        },
        {
          document: "pricing.md",
          quote:
            "Starter Plan... No API access... Email support only... Data retention limited to 30 days",
          confidence: "high",
        },
      ],
    },
  ],

  pricing: {
    plans: [
      {
        name: "Starter",
        price: "$49",
        billingPeriod: "monthly",
        includedUsage:
          "3 support agents, 1 shared inbox, and 2,000 automated ticket classifications per month",
        overagePolicy: null,
        limitations: [
          "No API access",
          "Email support only",
          "No custom integrations",
          "Data retention limited to 30 days",
        ],
        evidence: [
          {
            document: "pricing.md",
            quote:
              "Price: $49 per month. Includes 3 support agents, 1 shared inbox, and 2,000 automated ticket classifications per month.",
            confidence: "high",
          },
        ],
      },
      {
        name: "Growth",
        price: "$199",
        billingPeriod: "monthly",
        includedUsage:
          "15 support agents, 5 shared inboxes, and 25,000 automated ticket classifications per month",
        overagePolicy: null,
        limitations: [],
        evidence: [
          {
            document: "pricing.md",
            quote:
              "Price: $199 per month. Includes 15 support agents, 5 shared inboxes, and 25,000 automated ticket classifications per month.",
            confidence: "high",
          },
        ],
      },
      {
        name: "Enterprise",
        price: "Custom pricing",
        billingPeriod: null,
        includedUsage:
          "Unlimited support agents, custom ticket classification models, dedicated onboarding, SSO, audit logs, and advanced security controls",
        overagePolicy: null,
        limitations: [],
        evidence: [
          {
            document: "pricing.md",
            quote:
              "Enterprise Plan Custom pricing. Includes unlimited support agents, custom ticket classification models, dedicated onboarding, SSO, audit logs, and advanced security controls.",
            confidence: "high",
          },
        ],
      },
    ],
    freeTrial: {
      available: true,
      duration: "14 days for Starter and Growth plans",
      evidence: [
        {
          document: "pricing.md",
          quote:
            "ClearDesk AI offers a 14-day free trial for Starter and Growth plans.",
          confidence: "high",
        },
      ],
    },
  },

  policies: {
    refundPolicy: {
      summary:
        "Customers may request a refund within 14 days of the original purchase date. Starter and Growth refunds are only available if fewer than 500 automated ticket classifications have been used.",
      refundWindow: "14 days",
      nonRefundableItems: [
        "Enterprise setup fees",
        "Enterprise onboarding fees",
        "Custom model training fees",
      ],
      evidence: [
        {
          document: "refund_policy.md",
          quote:
            "Customers may request a refund within 14 days of the original purchase date.",
          confidence: "high",
        },
        {
          document: "refund_policy.md",
          quote:
            "Enterprise setup fees, onboarding fees, and custom model training fees are non-refundable.",
          confidence: "high",
        },
      ],
    },
    supportPolicy: {
      channels: [
        "Email support",
        "Help center",
        "Live chat for Growth and Enterprise",
        "Dedicated Slack channel for Enterprise",
      ],
      supportHours: "Monday to Friday, 9 AM to 6 PM Eastern Time",
      responseTimes: [
        {
          plan: "Starter",
          responseTime: "2 business days",
        },
        {
          plan: "Growth",
          responseTime: "12 business hours",
        },
        {
          plan: "Enterprise",
          responseTime: "4 business hours",
        },
        {
          plan: "Critical Enterprise issues",
          responseTime: "1 hour, available 24/7",
        },
      ],
      evidence: [
        {
          document: "support_policy.md",
          quote:
            "Standard support is available Monday to Friday, 9 AM to 6 PM Eastern Time.",
          confidence: "high",
        },
      ],
    },
  },

  security: {
    compliance: {
      soc2: false,
      gdpr: true,
      hipaa: false,
      iso27001: null,
      notes: [
        "SOC 2 Type II is in progress, not complete",
        "GDPR-ready with Data Processing Agreement available",
        "Not HIPAA compliant",
        "ISO 27001 status is not mentioned",
      ],
      evidence: [
        {
          document: "security.md",
          quote:
            "ClearDesk AI is currently in the process of completing SOC 2 Type II certification.",
          confidence: "high",
        },
        {
          document: "security.md",
          quote:
            "ClearDesk AI is GDPR-ready and provides a Data Processing Agreement for customers upon request.",
          confidence: "high",
        },
        {
          document: "security.md",
          quote:
            "ClearDesk AI is not HIPAA compliant and should not be used to process protected health information.",
          confidence: "high",
        },
      ],
    },
    dataHandling: {
      encryptionAtRest: true,
      encryptionInTransit: true,
      dataRetention:
        "Starter: 30 days. Growth: 180 days. Enterprise: Custom retention policy.",
      subProcessors: ["AWS", "Stripe", "SendGrid", "Datadog"],
      evidence: [
        {
          document: "security.md",
          quote:
            "Customer data is encrypted at rest using AES-256 encryption.",
          confidence: "high",
        },
        {
          document: "security.md",
          quote:
            "ClearDesk AI uses encryption in transit through TLS 1.2 or higher.",
          confidence: "high",
        },
      ],
    },
  },

  integrations: [
    {
      name: "Zendesk",
      category: "Support",
      availability: "native",
      evidence: [
        {
          document: "integrations.md",
          quote: "Native integrations: Zendesk",
          confidence: "high",
        },
      ],
    },
    {
      name: "Intercom",
      category: "Support",
      availability: "native",
      evidence: [
        {
          document: "integrations.md",
          quote: "Native integrations: Intercom",
          confidence: "high",
        },
      ],
    },
    {
      name: "Slack",
      category: "Communication",
      availability: "native",
      evidence: [
        {
          document: "integrations.md",
          quote: "Native integrations: Slack",
          confidence: "high",
        },
      ],
    },
    {
      name: "Zapier",
      category: "Automation",
      availability: "zapier",
      evidence: [
        {
          document: "integrations.md",
          quote:
            "ClearDesk AI supports Zapier for connecting to additional workflow tools.",
          confidence: "high",
        },
      ],
    },
    {
      name: "Microsoft Teams",
      category: "Communication",
      availability: "planned",
      evidence: [
        {
          document: "integrations.md",
          quote: "Planned integrations: Microsoft Teams",
          confidence: "high",
        },
      ],
    },
  ],

  apiActions: [
    {
      actionName: "Classify Ticket",
      description:
        "Classifies a support ticket by category, urgency, and suggested routing team.",
      method: "POST",
      endpoint: "/tickets/classify",
      authRequired: true,
      requiredPlan: "Growth or Enterprise",
      evidence: [
        {
          document: "api_docs.md",
          quote:
            "POST /tickets/classify Description: Classifies a support ticket by category, urgency, and suggested routing team.",
          confidence: "high",
        },
      ],
    },
    {
      actionName: "Create Ticket Summary",
      description:
        "Generates a short summary of a customer support conversation.",
      method: "POST",
      endpoint: "/tickets/summarize",
      authRequired: true,
      requiredPlan: "Growth or Enterprise",
      evidence: [
        {
          document: "api_docs.md",
          quote:
            "POST /tickets/summarize Description: Generates a short summary of a customer support conversation.",
          confidence: "high",
        },
      ],
    },
    {
      actionName: "Get Usage",
      description:
        "Returns monthly usage, including ticket classifications used and remaining quota.",
      method: "GET",
      endpoint: "/usage",
      authRequired: true,
      requiredPlan: "Growth or Enterprise",
      evidence: [
        {
          document: "api_docs.md",
          quote:
            "GET /usage Description: Returns monthly usage, including ticket classifications used and remaining quota.",
          confidence: "high",
        },
      ],
    },
    {
      actionName: "List Integrations",
      description: "Returns enabled integrations for the workspace.",
      method: "GET",
      endpoint: "/integrations",
      authRequired: true,
      requiredPlan: "Growth or Enterprise",
      evidence: [
        {
          document: "api_docs.md",
          quote:
            "GET /integrations Description: Returns enabled integrations for the workspace.",
          confidence: "high",
        },
      ],
    },
  ],

  agentReadiness: {
    score: 82,
    grade: "B",
    missingFields: [
      "company.regionsServed",
      "security.compliance.iso27001",
      "pricing.plans.overagePolicy",
    ],
    contradictions: [],
    recommendations: [
      "Publish regions served so AI agents know where the product can be purchased.",
      "Clarify ISO 27001 status.",
      "Add a clear overage policy for ticket classification usage.",
      "Publish a machine-readable Agent Card endpoint for external agents.",
    ],
  },

  metadata: {
    generatedAt: new Date().toISOString(),
    sourceDocuments: [
      "pricing.md",
      "refund_policy.md",
      "security.md",
      "integrations.md",
      "api_docs.md",
      "support_policy.md",
    ],
    schemaVersion: "1.0",
  },
};