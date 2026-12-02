import { createContext, useContext, useState, useEffect } from 'react';
import { initializeStorage, saveAppState } from '../utils/storage';
import { useAuth } from './AuthContext';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const { currentUser } = useAuth();
  const [state, setState] = useState(() => initializeStorage());

  // Save to localStorage whenever state mutates
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Helper to append a new activity log
  const logActivity = (action, target, type) => {
    if (!currentUser) return;
    const newAct = {
      id: `act-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action,
      target,
      type,
      timestamp: new Date().toISOString()
    };
    setState((prev) => ({
      ...prev,
      activities: [newAct, ...prev.activities]
    }));
  };

  // Add a new startup profile (Founder action)
  const addStartup = (startupData) => {
    const newId = Date.now();
    const newStartup = {
      id: newId,
      founderId: currentUser ? currentUser.id : "user-2",
      founder: currentUser ? currentUser.name : startupData.founder,
      location: startupData.location || "San Francisco, CA",
      logo: startupData.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(startupData.name)}&background=10b981&color=0f172a&bold=true`,
      rating: 5.0,
      growth: `${startupData.growthValue || 150}% YoY`,
      growthValue: Number(startupData.growthValue) || 150,
      funding: `$${(Number(startupData.fundingValue) / 1000000).toFixed(1)}M`,
      fundingValue: Number(startupData.fundingValue) || 1000000,
      fundingTarget: Number(startupData.fundingTarget) || 5000000,
      valuation: `$${(Number(startupData.valuationValue) / 1000000).toFixed(1)}M`,
      valuationValue: Number(startupData.valuationValue) || 20000000,
      revenue: `$${(Number(startupData.revenueValue) / 1000000).toFixed(1)}M ARR`,
      revenueValue: Number(startupData.revenueValue) || 1000000,
      employees: Number(startupData.employees) || 10,
      founded: Number(startupData.founded) || new Date().getFullYear(),
      stage: startupData.stage || "Seed",
      status: "Actively Raising",
      problem: startupData.problem || "Market fragmentation and manual workflow delays.",
      solution: startupData.solution || "Automated cloud platform delivering sub-second performance.",
      businessModel: startupData.businessModel || "B2B SaaS subscription model.",
      marketSize: startupData.marketSize || "$50B Global Market",
      traction: startupData.traction || "Strong early adopter traction with expanding ARR.",
      burnRate: "$100K/month",
      monthlyRevenueHistory: [
        { month: "Jan", revenue: 100 },
        { month: "Feb", revenue: 140 },
        { month: "Mar", revenue: 190 },
        { month: "Apr", revenue: 250 },
        { month: "May", revenue: 310 },
        { month: "Jun", revenue: 380 }
      ],
      userGrowthHistory: [
        { month: "Jan", users: 1000 },
        { month: "Feb", users: 2500 },
        { month: "Mar", users: 4800 },
        { month: "Apr", users: 7200 },
        { month: "May", users: 11000 },
        { month: "Jun", users: 16000 }
      ],
      keyMetrics: [
        { label: "ARR Run-Rate", value: `$${(Number(startupData.revenueValue) / 1000000).toFixed(1)}M` },
        { label: "Gross Margin", value: "85%" },
        { label: "LTV : CAC", value: "4.2x" },
        { label: "Net Retention Rate", value: "135%" }
      ],
      investmentHighlights: [
        "Proprietary technology architecture with granted patent portfolio",
        "Rapid ARR growth backed by strong net revenue retention",
        "Seasoned founding team with previous successful exits",
        "Large addressable market expansion opportunity"
      ],
      ...startupData
    };

    setState((prev) => ({
      ...prev,
      startups: [newStartup, ...prev.startups]
    }));

    logActivity("published new startup profile", newStartup.name, "STARTUP");
    return newStartup;
  };

  // Update existing startup (Founder action)
  const updateStartup = (updatedStartup) => {
    setState((prev) => ({
      ...prev,
      startups: prev.startups.map((s) => (s.id === updatedStartup.id ? updatedStartup : s))
    }));
    logActivity("updated startup metrics for", updatedStartup.name, "STARTUP");
  };

  // Express Investment Interest (Investor action)
  const expressInterest = ({ startupId, amount, stage, timeline, message }) => {
    if (!currentUser) return null;
    const targetStartup = state.startups.find((s) => s.id === Number(startupId));
    if (!targetStartup) return null;

    const newRequest = {
      id: `req-${Date.now()}`,
      investorId: currentUser.id,
      investorName: currentUser.name,
      investorFirm: currentUser.title || "Angel Investor",
      investorAvatar: currentUser.avatar,
      startupId: targetStartup.id,
      startupName: targetStartup.name,
      founderId: targetStartup.founderId,
      amount: amount || "$500,000",
      amountValue: parseFloat((amount || "500000").replace(/[^0-9.]/g, "")) || 500000,
      stage: stage || targetStartup.stage,
      timeline: timeline || "30 Days",
      message: message || "Interested in learning more about your round.",
      status: "Interested",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Create notification for founder
    const newNotif = {
      id: `notif-${Date.now()}`,
      recipientId: targetStartup.founderId,
      title: "New Investment Interest",
      message: `${currentUser.name} expressed ${amount} investment interest in ${targetStartup.name}.`,
      type: "INTEREST",
      read: false,
      link: "/founder/investors",
      createdAt: new Date().toISOString()
    };

    setState((prev) => ({
      ...prev,
      investmentRequests: [newRequest, ...prev.investmentRequests],
      notifications: [newNotif, ...prev.notifications]
    }));

    logActivity(`expressed ${amount} investment interest in`, targetStartup.name, "INTEREST");
    return newRequest;
  };

  // Update Deal Pipeline Status (Investor or Founder action)
  const updateDealStatus = (requestId, newStatus) => {
    const targetReq = state.investmentRequests.find((r) => r.id === requestId);
    if (!targetReq) return;

    const updatedRequests = state.investmentRequests.map((r) =>
      r.id === requestId ? { ...r, status: newStatus, updatedAt: new Date().toISOString() } : r
    );

    // Notify counterpart
    const recipientId = currentUser?.id === targetReq.investorId ? targetReq.founderId : targetReq.investorId;
    const newNotif = {
      id: `notif-${Date.now()}`,
      recipientId,
      title: "Deal Pipeline Update",
      message: `Investment request for ${targetReq.startupName} moved to '${newStatus}'.`,
      type: "PIPELINE",
      read: false,
      link: currentUser?.role === "INVESTOR" ? "/investor/deals" : "/founder/investors",
      createdAt: new Date().toISOString()
    };

    setState((prev) => ({
      ...prev,
      investmentRequests: updatedRequests,
      notifications: [newNotif, ...prev.notifications]
    }));

    logActivity(`updated deal stage to '${newStatus}' for`, targetReq.startupName, "PIPELINE");
  };

  // Start conversation or get existing between 2 users
  const getOrCreateConversation = (participantId, startupId) => {
    if (!currentUser) return null;
    let conv = state.conversations.find(
      (c) => c.participants.includes(currentUser.id) && c.participants.includes(participantId)
    );

    if (!conv) {
      const targetStartup = state.startups.find((s) => s.id === Number(startupId)) || { name: "Venture Deal" };
      conv = {
        id: `conv-${Date.now()}`,
        participants: [currentUser.id, participantId],
        startupId: startupId || 1,
        startupName: targetStartup.name,
        lastMessage: "Conversation started.",
        lastMessageTime: new Date().toISOString(),
        unreadCount: { [participantId]: 1, [currentUser.id]: 0 }
      };

      setState((prev) => ({
        ...prev,
        conversations: [conv, ...prev.conversations]
      }));
    }

    return conv;
  };

  // Send message in conversation
  const sendMessage = (conversationId, text) => {
    if (!currentUser || !text.trim()) return;
    const conv = state.conversations.find((c) => c.id === conversationId);
    if (!conv) return;

    const otherParticipantId = conv.participants.find((p) => p !== currentUser.id);

    const newMsg = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text: text.trim(),
      createdAt: new Date().toISOString()
    };

    const updatedConvs = state.conversations.map((c) =>
      c.id === conversationId
        ? {
            ...c,
            lastMessage: text.trim(),
            lastMessageTime: new Date().toISOString(),
            unreadCount: {
              ...c.unreadCount,
              [otherParticipantId]: (c.unreadCount?.[otherParticipantId] || 0) + 1
            }
          }
        : c
    );

    // Create message notification for recipient
    const newNotif = {
      id: `notif-${Date.now()}`,
      recipientId: otherParticipantId,
      title: "New Message Received",
      message: `${currentUser.name} sent you a message: "${text.slice(0, 40)}..."`,
      type: "MESSAGE",
      read: false,
      link: "/messages",
      createdAt: new Date().toISOString()
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, newMsg],
      conversations: updatedConvs,
      notifications: [newNotif, ...prev.notifications]
    }));
  };

  // Schedule a meeting
  const scheduleMeeting = (meetingData) => {
    if (!currentUser) return;
    const newMtg = {
      id: `mtg-${Date.now()}`,
      title: meetingData.title || "Investment Diligence Call",
      participantId: meetingData.participantId,
      participantName: meetingData.participantName,
      participantRole: meetingData.participantRole,
      participantAvatar: meetingData.participantAvatar,
      organizerId: currentUser.id,
      startupName: meetingData.startupName || "Venture Opportunity",
      date: meetingData.date,
      time: meetingData.time,
      duration: meetingData.duration || "45 mins",
      locationUrl: `https://meet.ventureconnect.demo/vc-${Date.now().toString().slice(-4)}`,
      notes: meetingData.notes || "Initial investment dealflow discussion.",
      status: "UPCOMING"
    };

    const newNotif = {
      id: `notif-${Date.now()}`,
      recipientId: meetingData.participantId,
      title: "New Meeting Scheduled",
      message: `${currentUser.name} scheduled a meeting '${newMtg.title}' on ${newMtg.date} at ${newMtg.time}.`,
      type: "MEETING",
      read: false,
      link: "/meetings",
      createdAt: new Date().toISOString()
    };

    setState((prev) => ({
      ...prev,
      meetings: [newMtg, ...prev.meetings],
      notifications: [newNotif, ...prev.notifications]
    }));

    logActivity(`scheduled meeting with ${meetingData.participantName} for`, newMtg.startupName, "MEETING");
  };

  // Toggle watchlist save
  const toggleSaveStartup = (startupId) => {
    const numId = Number(startupId);
    const isSaved = state.savedStartupIds.includes(numId);
    const updatedSaved = isSaved
      ? state.savedStartupIds.filter((id) => id !== numId)
      : [...state.savedStartupIds, numId];

    setState((prev) => ({
      ...prev,
      savedStartupIds: updatedSaved
    }));

    const target = state.startups.find((s) => s.id === numId);
    logActivity(isSaved ? "removed from watchlist" : "saved to watchlist", target ? target.name : "Startup", "WATCHLIST");
    return !isSaved;
  };

  // Toggle startup in side-by-side comparison (up to 4 startups)
  const toggleCompareStartup = (startupId) => {
    const numId = Number(startupId);
    const currentCompared = state.comparedStartupIds || [];
    const isCompared = currentCompared.includes(numId);

    if (!isCompared && currentCompared.length >= 4) {
      return { added: false, limitReached: true };
    }

    const updatedCompared = isCompared
      ? currentCompared.filter((id) => id !== numId)
      : [...currentCompared, numId];

    setState((prev) => ({
      ...prev,
      comparedStartupIds: updatedCompared
    }));

    return { added: !isCompared, limitReached: false };
  };

  const clearComparedStartups = () => {
    setState((prev) => ({
      ...prev,
      comparedStartupIds: []
    }));
  };

  // Mark all notifications as read
  const markNotificationsAsRead = () => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.recipientId === currentUser.id ? { ...n, read: true } : n
      )
    }));
  };

  return (
    <AppDataContext.Provider
      value={{
        startups: state.startups,
        investmentRequests: state.investmentRequests,
        conversations: state.conversations,
        messages: state.messages,
        notifications: state.notifications,
        meetings: state.meetings,
        activities: state.activities,
        savedStartupIds: state.savedStartupIds,
        comparedStartupIds: state.comparedStartupIds || [],
        addStartup,
        updateStartup,
        expressInterest,
        updateDealStatus,
        getOrCreateConversation,
        sendMessage,
        scheduleMeeting,
        toggleSaveStartup,
        toggleCompareStartup,
        clearComparedStartups,
        markNotificationsAsRead
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within an AppDataProvider");
  }
  return context;
};
