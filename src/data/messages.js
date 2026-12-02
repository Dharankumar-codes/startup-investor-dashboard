export const seedConversations = [
  {
    id: "conv-1",
    participants: ["user-1", "user-2"],
    startupId: 1,
    startupName: "NexusAI Dynamics",
    lastMessage: "Thanks Marcus! Looking forward to reviewing the Series A term sheet outline tomorrow.",
    lastMessageTime: "2026-08-09T18:30:00.000Z",
    unreadCount: {
      "user-1": 0,
      "user-2": 1
    }
  },
  {
    id: "conv-2",
    participants: ["user-3", "user-4"],
    startupId: 4,
    startupName: "VerdeVolt Energy",
    lastMessage: "Our battery cell test lab data has been uploaded to the due diligence room.",
    lastMessageTime: "2026-08-09T16:15:00.000Z",
    unreadCount: {
      "user-3": 1,
      "user-4": 0
    }
  }
];

export const seedMessages = [
  {
    id: "msg-1",
    conversationId: "conv-1",
    senderId: "user-1",
    senderName: "Marcus Vance",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    text: "Hi Dr. Rostova, we reviewed your pitch deck and pilot metrics for NexusAI. Extremely impressed with your 142% net retention rate.",
    createdAt: "2026-08-09T17:00:00.000Z"
  },
  {
    id: "msg-2",
    conversationId: "conv-1",
    senderId: "user-2",
    senderName: "Dr. Elena Rostova",
    senderAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    text: "Thank you Marcus! We've seen massive enterprise pull across Fortune 500 customers this quarter.",
    createdAt: "2026-08-09T17:45:00.000Z"
  },
  {
    id: "msg-3",
    conversationId: "conv-1",
    senderId: "user-1",
    senderName: "Marcus Vance",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    text: "Apex Ventures is prepared to lead with $1.5M. Let's schedule a formal diligence call.",
    createdAt: "2026-08-09T18:10:00.000Z"
  },
  {
    id: "msg-4",
    conversationId: "conv-1",
    senderId: "user-2",
    senderName: "Dr. Elena Rostova",
    senderAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    text: "Thanks Marcus! Looking forward to reviewing the Series A term sheet outline tomorrow.",
    createdAt: "2026-08-09T18:30:00.000Z"
  }
];
