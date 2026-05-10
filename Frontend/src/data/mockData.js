// mockData.js
// This is your data layer. Right now it returns static objects,
// but each function maps 1-to-1 to a real API call you'd make later:
//   getResources()  → AWS DescribeInstances / GCP list / Azure list
//   getCosts()      → AWS Cost Explorer / GCP Billing / Azure Cost Management
//   getUptime()     → AWS CloudWatch / GCP Monitoring / Azure Monitor

export const PROVIDERS = {
  aws:   { label: "AWS",          color: "#E89300", icon: "☁" },
  gcp:   { label: "Google Cloud", color: "#4285F4", icon: "☁" },
  azure: { label: "Azure",        color: "#0078D4", icon: "☁" },
};

export function getResources() {
  return [
    { id: "r1",  name: "prod-api-01",     provider: "aws",   type: "EC2 Instance",   region: "us-east-1",       status: "healthy", cpu: 42, mem: 61, cost: 120 },
    { id: "r2",  name: "analytics-db",    provider: "gcp",   type: "Cloud SQL",      region: "us-central1",     status: "healthy", cpu: 28, mem: 74, cost: 210 },
    { id: "r3",  name: "staging-vm",      provider: "azure", type: "Virtual Machine", region: "canadacentral",  status: "warning", cpu: 91, mem: 55, cost: 85  },
    { id: "r4",  name: "ml-training",     provider: "gcp",   type: "Compute Engine", region: "us-central1",     status: "idle",    cpu: 2,  mem: 18, cost: 310 },
    { id: "r5",  name: "cdn-edge",        provider: "aws",   type: "CloudFront",     region: "global",          status: "healthy", cpu: 15, mem: 30, cost: 60  },
    { id: "r6",  name: "backup-store",    provider: "azure", type: "Blob Storage",   region: "eastus",          status: "error",   cpu: 0,  mem: 0,  cost: 40  },
    { id: "r7",  name: "user-auth-svc",   provider: "aws",   type: "Lambda",         region: "us-west-2",       status: "healthy", cpu: 8,  mem: 22, cost: 30  },
    { id: "r8",  name: "data-pipeline",   provider: "gcp",   type: "Dataflow",       region: "europe-west1",    status: "healthy", cpu: 55, mem: 68, cost: 180 },
    { id: "r9",  name: "app-gateway",     provider: "azure", type: "App Gateway",    region: "westeurope",      status: "healthy", cpu: 33, mem: 41, cost: 95  },
    { id: "r10", name: "redis-cache",     provider: "aws",   type: "ElastiCache",    region: "us-east-1",       status: "healthy", cpu: 19, mem: 88, cost: 75  },
    { id: "r11", name: "bigquery-dw",     provider: "gcp",   type: "BigQuery",       region: "us",              status: "healthy", cpu: 0,  mem: 0,  cost: 820 },
    { id: "r12", name: "k8s-cluster",     provider: "azure", type: "AKS",            region: "canadacentral",   status: "warning", cpu: 78, mem: 82, cost: 340 },
  ];
}

export function getCosts() {
  // Month-to-date spend per provider
  const byProvider = [
    { provider: "aws",   label: "AWS",          spent: 2310, budget: 3000, color: "#E89300" },
    { provider: "gcp",   label: "Google Cloud", spent: 1540, budget: 2000, color: "#4285F4" },
    { provider: "azure", label: "Azure",        spent: 971,  budget: 1000, color: "#0078D4" },
  ];

  // Top services by cost
  const topServices = [
    { name: "BigQuery",       provider: "gcp",   amount: 820 },
    { name: "EC2 Compute",    provider: "aws",   amount: 720 },
    { name: "AKS Cluster",    provider: "azure", amount: 340 },
    { name: "Dataflow",       provider: "gcp",   amount: 310 },
    { name: "S3 Storage",     provider: "aws",   amount: 290 },
    { name: "RDS Database",   provider: "aws",   amount: 240 },
    { name: "Cloud SQL",      provider: "gcp",   amount: 210 },
    { name: "App Gateway",    provider: "azure", amount: 195 },
    { name: "CloudFront CDN", provider: "aws",   amount: 180 },
    { name: "Blob Storage",   provider: "azure", amount: 165 },
  ];

  // Daily spend for the past 14 days (for trend chart)
  const dailyTrend = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return {
      date: d.toLocaleDateString("en-CA", { month: "short", day: "numeric" }),
      aws:   Math.round(180 + Math.random() * 60),
      gcp:   Math.round(110 + Math.random() * 50),
      azure: Math.round(70  + Math.random() * 40),
    };
  });

  const totalSpent  = byProvider.reduce((s, p) => s + p.spent,  0);
  const totalBudget = byProvider.reduce((s, p) => s + p.budget, 0);

  return { byProvider, topServices, dailyTrend, totalSpent, totalBudget };
}

export function getUptime() {
  // 90-day uptime history per provider
  const history = Array.from({ length: 90 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (89 - i));
    return {
      date:  d.toLocaleDateString("en-CA", { month: "short", day: "numeric" }),
      aws:   parseFloat((98.5 + Math.random() * 1.5).toFixed(2)),
      gcp:   parseFloat((97.8 + Math.random() * 2.1).toFixed(2)),
      azure: parseFloat((97.0 + Math.random() * 2.8).toFixed(2)),
    };
  });

  const summary = [
    { provider: "aws",   label: "AWS",          uptime: 99.9, incidents: 1, color: "#E89300" },
    { provider: "gcp",   label: "Google Cloud", uptime: 99.7, incidents: 2, color: "#4285F4" },
    { provider: "azure", label: "Azure",        uptime: 99.1, incidents: 4, color: "#0078D4" },
  ];

  return { history, summary };
}

export function getAlerts() {
  return [
    { id: "a1", severity: "error",   title: "backup-store unreachable",       detail: "Connection timeout — Azure East US",       time: "10m ago",  provider: "azure" },
    { id: "a2", severity: "warning", title: "staging-vm CPU at 91%",          detail: "Threshold exceeded — Azure Canada Central", time: "34m ago",  provider: "azure" },
    { id: "a3", severity: "warning", title: "k8s-cluster memory at 82%",      detail: "Pod pressure building — Azure AKS",         time: "1h ago",   provider: "azure" },
    { id: "a4", severity: "info",    title: "ml-training marked idle",         detail: "No activity for 6 hours — GCP Compute",     time: "2h ago",   provider: "gcp"   },
    { id: "a5", severity: "info",    title: "Budget pace 12% over target",     detail: "Azure approaching monthly cap",             time: "3h ago",   provider: "azure" },
    { id: "a6", severity: "success", title: "prod-api-01 deployment complete", detail: "All health checks passing — AWS EC2",       time: "5h ago",   provider: "aws"   },
  ];
}
