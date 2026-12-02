export const PIPELINE_STAGES = [
  { id: "Interested", label: "Interested", color: "blue" },
  { id: "Contacted", label: "Contacted", color: "cyan" },
  { id: "Meeting", label: "Meeting Scheduled", color: "purple" },
  { id: "Due Diligence", label: "Due Diligence", color: "amber" },
  { id: "Negotiation", label: "Term Sheet / Negotiation", color: "emerald" },
  { id: "Invested", label: "Invested", color: "teal" },
  { id: "Rejected", label: "Passed", color: "rose" }
];

export const seedInvestmentRequests = [
  {
    id: "req-1",
    investorId: "user-1",
    investorName: "Marcus Vance",
    investorFirm: "Apex Ventures",
    investorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    startupId: 1,
    startupName: "NexusAI Dynamics",
    founderId: "user-2",
    amount: "$1,500,000",
    amountValue: 1500000,
    stage: "Series A",
    timeline: "30-60 Days",
    message: "Hi Elena, we've followed NexusAI's autonomous agent traction closely. We'd love to discuss leading your Series A round with a $1.5M check.",
    status: "Negotiation",
    createdAt: "2026-08-01T10:00:00.000Z",
    updatedAt: "2026-08-08T14:30:00.000Z"
  },
  {
    id: "req-2",
    investorId: "user-3",
    investorName: "Sarah Jenkins",
    investorFirm: "Horizon Capital",
    investorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    startupId: 4,
    startupName: "VerdeVolt Energy",
    founderId: "user-4",
    amount: "$3,000,000",
    amountValue: 3000000,
    stage: "Series B",
    timeline: "Immediate",
    message: "Hello Vikram, Horizon Capital is very interested in VerdeVolt's solid-state battery pilot line performance. Let's review your financial projections.",
    status: "Due Diligence",
    createdAt: "2026-08-04T11:15:00.000Z",
    updatedAt: "2026-08-07T09:20:00.000Z"
  },
  {
    id: "req-3",
    investorId: "user-1",
    investorName: "Marcus Vance",
    investorFirm: "Apex Ventures",
    investorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    startupId: 5,
    startupName: "CipherGuard Security",
    founderId: "user-97",
    amount: "$750,000",
    amountValue: 750000,
    stage: "Series A",
    timeline: "30 Days",
    message: "Tariq, quantum-safe encryption is a core thesis for Apex this year. Expressing initial interest in participating in your current Series A.",
    status: "Contacted",
    createdAt: "2026-08-06T15:45:00.000Z",
    updatedAt: "2026-08-06T15:45:00.000Z"
  }
];
