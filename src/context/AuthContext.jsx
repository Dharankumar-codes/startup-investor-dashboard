import { createContext, useContext, useState, useEffect } from 'react';
import { getStoredAuthUser, setStoredAuthUser, initializeStorage } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load active session from storage
    const session = getStoredAuthUser();
    if (session) {
      setCurrentUser(session);
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const appState = initializeStorage();
    const user = appState.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
    );

    if (!user) {
      return { success: false, error: "Invalid email or password credentials." };
    }

    setCurrentUser(user);
    setStoredAuthUser(user);
    return { success: true, user };
  };

  const loginAsDemo = (role) => {
    const appState = initializeStorage();
    const demoEmail = role === 'FOUNDER' ? 'founder@ventureconnect.demo' : 'investor@ventureconnect.demo';
    const user = appState.users.find((u) => u.email === demoEmail);
    if (user) {
      setCurrentUser(user);
      setStoredAuthUser(user);
      return { success: true, user };
    }
    return { success: false, error: "Demo user not found." };
  };

  const register = (userData) => {
    const appState = initializeStorage();
    const existing = appState.users.find((u) => u.email.toLowerCase() === userData.email.toLowerCase().trim());
    if (existing) {
      return { success: false, error: "An account with this email already exists." };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role || "INVESTOR",
      avatar: userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=10b981&color=0f172a&bold=true`,
      location: userData.location || "San Francisco, CA",
      title: userData.role === "FOUNDER" ? "Startup Founder" : "Venture Investor",
      bio: userData.bio || "Member at VentureConnect ecosystem.",
      ...(userData.role === "INVESTOR" ? {
        investmentFocus: ["AI & Machine Learning", "SaaS"],
        preferredStages: ["Seed", "Series A"],
        ticketSize: "$100K - $1M",
        portfolioCount: 0
      } : {
        skills: ["Product Management", "Fundraising"],
        startupId: null
      })
    };

    appState.users.push(newUser);
    localStorage.setItem('ventureconnect_state_v1', JSON.stringify(appState));

    setCurrentUser(newUser);
    setStoredAuthUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    setStoredAuthUser(null);
  };

  const updateProfile = (updatedFields) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setStoredAuthUser(updatedUser);

    const appState = initializeStorage();
    const idx = appState.users.findIndex((u) => u.id === currentUser.id);
    if (idx !== -1) {
      appState.users[idx] = updatedUser;
      localStorage.setItem('ventureconnect_state_v1', JSON.stringify(appState));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        loading,
        login,
        loginAsDemo,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!currentUser,
        isInvestor: currentUser?.role === "INVESTOR",
        isFounder: currentUser?.role === "FOUNDER"
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
