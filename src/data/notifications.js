export const seedNotifications = [
  {
    id: "notif-1",
    recipientId: "user-2",
    title: "New Investment Interest",
    message: "Marcus Vance (Apex Ventures) expressed $1,500,000 investment interest in NexusAI Dynamics.",
    type: "INTEREST",
    read: false,
    link: "/founder/investors",
    createdAt: "2026-08-09T18:15:00.000Z"
  },
  {
    id: "notif-2",
    recipientId: "user-1",
    title: "Request Accepted",
    message: "Dr. Elena Rostova accepted your investment request for NexusAI Dynamics.",
    type: "ACCEPT",
    read: false,
    link: "/messages",
    createdAt: "2026-08-09T17:50:00.000Z"
  },
  {
    id: "notif-3",
    recipientId: "user-4",
    title: "Meeting Scheduled",
    message: "Sarah Jenkins scheduled a Series B Due Diligence Call for tomorrow at 2:00 PM.",
    type: "MEETING",
    read: true,
    link: "/meetings",
    createdAt: "2026-08-09T14:20:00.000Z"
  },
  {
    id: "notif-4",
    recipientId: "user-1",
    title: "Watchlist Alert",
    message: "VerdeVolt Energy updated their Q2 revenue growth metrics (+280% YoY).",
    type: "UPDATE",
    read: true,
    link: "/startup/4",
    createdAt: "2026-08-08T09:10:00.000Z"
  }
];
