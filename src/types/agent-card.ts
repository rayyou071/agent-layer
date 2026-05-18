export type Evidence = {
  document: string;
  quote: string;
  confidence: "low" | "medium" | "high";
};

export type AgentCard = {
  company: {
    name: string | null;
    description: string | null;
    website: string | null;
    industry: string | null;
    regionsServed: string[];
    evidence: Evidence[];
  };

  products: {
    name: string;
    description: string;
    features: string[];
    limitations: string[];
    evidence: Evidence[];
  }[];

  pricing: {
    plans: {
      name: string;
      price: string | null;
      billingPeriod: string | null;
      includedUsage: string | null;
      overagePolicy: string | null;
      limitations: string[];
      evidence: Evidence[];
    }[];
    freeTrial: {
      available: boolean | null;
      duration: string | null;
      evidence: Evidence[];
    };
  };

  policies: {
    refundPolicy: {
      summary: string | null;
      refundWindow: string | null;
      nonRefundableItems: string[];
      evidence: Evidence[];
    };
    supportPolicy: {
      channels: string[];
      supportHours: string | null;
      responseTimes: {
        plan: string;
        responseTime: string;
      }[];
      evidence: Evidence[];
    };
  };

  security: {
    compliance: {
      soc2: boolean | null;
      gdpr: boolean | null;
      hipaa: boolean | null;
      iso27001: boolean | null;
      notes: string[];
      evidence: Evidence[];
    };
    dataHandling: {
      encryptionAtRest: boolean | null;
      encryptionInTransit: boolean | null;
      dataRetention: string | null;
      subProcessors: string[];
      evidence: Evidence[];
    };
  };

  integrations: {
    name: string;
    category: string;
    availability: "native" | "api" | "zapier" | "planned" | "unknown";
    evidence: Evidence[];
  }[];

  apiActions: {
    actionName: string;
    description: string;
    method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    endpoint: string;
    authRequired: boolean;
    requiredPlan: string | null;
    evidence: Evidence[];
  }[];

  agentReadiness: {
    score: number;
    grade: "A" | "B" | "C" | "D" | "F";
    missingFields: string[];
    contradictions: {
      field: string;
      description: string;
      documents: string[];
      severity: "low" | "medium" | "high";
    }[];
    recommendations: string[];
  };

  metadata: {
    generatedAt: string;
    sourceDocuments: string[];
    schemaVersion: "1.0";
  };
};